/**
 * 中福云官网管理中心 · CMS 内容管理与媒体素材库模块
 */

import { CMS_PAGES, getPageSchema } from '../cms/schema.js'
import {
  DEFAULT_HERO_SLIDES,
  DEFAULT_PLATFORM_STEPS,
  DEFAULT_CASES,
  DEFAULT_NEWS,
  BUILTIN_MEDIA
} from '../cms/defaults.js'

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function clone(obj) {
  return JSON.parse(JSON.stringify(obj))
}

function fmtSize(bytes) {
  if (!bytes) return '0 B'
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
}

function fmtTime(iso) {
  if (!iso) return '尚未发布自定义修改'
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return iso
  const pad = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`
}

/** 浏览器端图片智能压缩（超大 JPG/PNG 转高质量 WebP/JPG，GIF/SVG 与小图保留原样） */
async function prepareImagePayload(file) {
  const allowed = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/svg+xml']
  if (!allowed.includes(file.type)) {
    throw new Error('仅支持 JPG、PNG、WebP、GIF 或 SVG 图片。')
  }
  const readAsDataUrl = (f) =>
    new Promise((resolve, reject) => {
      const fr = new FileReader()
      fr.onload = () => resolve(String(fr.result || ''))
      fr.onerror = () => reject(new Error('读取图片失败'))
      fr.readAsDataURL(f)
    })

  // GIF / SVG 或体积小于 1.2MB 的图片原样上传，保留透明通道与原清晰度
  if (file.type === 'image/gif' || file.type === 'image/svg+xml' || file.size <= 1.2 * 1024 * 1024) {
    if (file.size > 4 * 1024 * 1024) {
      throw new Error('图片体积超过 4MB，请压缩后再上传。')
    }
    const dataUrl = await readAsDataUrl(file)
    return {
      filename: file.name,
      contentType: file.type,
      dataBase64: dataUrl.split(',')[1] || ''
    }
  }

  // 大于 1.2MB 的 JPG/PNG/WebP 缩放至最大宽度 1920px 并压缩
  const dataUrl = await readAsDataUrl(file)
  const img = await new Promise((resolve, reject) => {
    const el = new Image()
    el.onload = () => resolve(el)
    el.onerror = () => reject(new Error('图片解析失败'))
    el.src = dataUrl
  })
  const maxW = 1920
  const scale = img.naturalWidth > maxW ? maxW / img.naturalWidth : 1
  const w = Math.max(1, Math.round(img.naturalWidth * scale))
  const h = Math.max(1, Math.round(img.naturalHeight * scale))
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')
  ctx.drawImage(img, 0, 0, w, h)

  const outType = file.type === 'image/png' ? 'image/webp' : 'image/jpeg'
  const outUrl = canvas.toDataURL(outType, 0.88)
  return {
    filename: file.name,
    contentType: outType,
    dataBase64: outUrl.split(',')[1] || ''
  }
}

const PAGE_GROUPS = [
  { title: '全站通用', ids: ['global'] },
  { title: '官网 8 大主栏目', ids: ['index', 'business', 'product', 'solutions', 'cases', 'news', 'about', 'contact'] },
  { title: '细分产品专页', ids: ['product-aiot', 'product-drone', 'product-energy', 'product-digital'] }
]

const CASE_CATS = [
  { value: 'shipyard', label: '智慧船厂' },
  { value: 'farm', label: '智慧养殖场' },
  { value: 'construction', label: '智慧工地' },
  { value: 'gov', label: '孪生水利 / 校园 / 能源' }
]

const NEWS_CATS = [
  { value: 'company', label: '企业要闻' },
  { value: 'product', label: '标杆上线 / 产品创新' },
  { value: 'tech', label: '权威认证 / 央国企交付' }
]

export function createCmsController({ showToast, onAuthExpired }) {
  const cmsState = {
    loaded: false,
    version: 0,
    updatedAt: '',
    activePageId: 'global',
    pageFilter: '',
    // 服务端已发布快照
    savedOverrides: {},
    savedCollections: {},
    // 当前编辑器草稿
    draftOverrides: {},
    draftCollections: {},
    dirty: false,
    // 富集合当前激活 tab
    activeHeroIdx: 0,
    activeStepIdx: 0,
    // 媒体素材
    uploadedMedia: [],
    mediaTab: 'uploaded',
    mediaQuery: '',
    // 媒体选择器回调
    pickerCallback: null,
    pickerTab: 'builtin',
    pickerQuery: ''
  }

  /* DOM 引用 */
  const pageListEl = document.getElementById('cmsPageList')
  const pageSearchEl = document.getElementById('cmsPageSearch')
  const curTitleEl = document.getElementById('cmsCurTitle')
  const curDescEl = document.getElementById('cmsCurDesc')
  const statusPillEl = document.getElementById('cmsStatusPill')
  const previewLinkEl = document.getElementById('cmsPreviewLink')
  const editorBodyEl = document.getElementById('cmsEditorBody')
  const saveBtn = document.getElementById('cmsSaveBtn')
  const resetPageBtn = document.getElementById('cmsResetPageBtn')
  const resetAllBtn = document.getElementById('cmsResetAllBtn')
  const dirtyDotEl = document.getElementById('cmsDirtyDot')
  const versionMetaEl = document.getElementById('cmsVersionMeta')
  const exportJsonBtn = document.getElementById('cmsExportJsonBtn')
  const importJsonBtn = document.getElementById('cmsImportJsonBtn')
  const importFileEl = document.getElementById('cmsImportFile')

  /* 媒体库 DOM */
  const mediaGridEl = document.getElementById('mediaGrid')
  const mediaLibTabsEl = document.getElementById('mediaLibTabs')
  const mediaSearchEl = document.getElementById('mediaSearchInput')
  const mediaUploadInput = document.getElementById('mediaUploadInput')
  const mediaDropZone = document.getElementById('mediaDropZone')
  const uploadedCountEl = document.getElementById('uploadedCount')
  const builtinCountEl = document.getElementById('builtinCount')

  /* 媒体选择弹窗 DOM */
  const pickerModal = document.getElementById('mediaPickerModal')
  const pickerGridEl = document.getElementById('pickerGrid')
  const pickerTabsEl = document.getElementById('pickerTabs')
  const pickerSearchEl = document.getElementById('pickerSearch')
  const pickerUploadInput = document.getElementById('pickerUploadInput')

  /* 案例/新闻编辑弹窗 DOM */
  const itemModal = document.getElementById('itemEditorModal')
  const itemDlgTitle = document.getElementById('itemDlgTitle')
  const itemEditorForm = document.getElementById('itemEditorForm')

  async function apiJson(url, opts = {}) {
    const res = await fetch(url, { credentials: 'same-origin', ...opts })
    if (res.status === 401) {
      onAuthExpired?.()
      throw new Error('AUTH_EXPIRED')
    }
    const data = await res.json().catch(() => ({}))
    if (!res.ok || !data.ok) {
      throw new Error(data.error || '请求失败，请稍后重试。')
    }
    return data
  }

  function getCollectionData(name) {
    if (Array.isArray(cmsState.draftCollections[name])) {
      return cmsState.draftCollections[name]
    }
    if (name === 'heroSlides') return clone(DEFAULT_HERO_SLIDES)
    if (name === 'platformSteps') return clone(DEFAULT_PLATFORM_STEPS)
    if (name === 'cases') return clone(DEFAULT_CASES)
    if (name === 'news') return clone(DEFAULT_NEWS)
    return []
  }

  function ensureDraftCollection(name) {
    if (!Array.isArray(cmsState.draftCollections[name])) {
      cmsState.draftCollections[name] = getCollectionData(name)
    }
    return cmsState.draftCollections[name]
  }

  function computeDirty() {
    const a = JSON.stringify({ o: cmsState.savedOverrides, c: cmsState.savedCollections })
    const b = JSON.stringify({ o: cmsState.draftOverrides, c: cmsState.draftCollections })
    cmsState.dirty = a !== b
    updateStatusIndicators()
  }

  function countPageCustomizations(page) {
    let n = 0
    for (const sec of page.sections || []) {
      for (const f of sec.fields || []) {
        const v = cmsState.draftOverrides[f.key]
        if (typeof v === 'string' && v !== '' && v !== f.defaultValue) n += 1
      }
    }
    for (const colName of page.collections || []) {
      if (Array.isArray(cmsState.draftCollections[colName])) n += 1
    }
    return n
  }

  function updateStatusIndicators() {
    if (dirtyDotEl) dirtyDotEl.hidden = !cmsState.dirty
    if (statusPillEl) {
      statusPillEl.textContent = cmsState.dirty ? '有未保存的修改' : '已同步线上'
      statusPillEl.classList.toggle('is-dirty', cmsState.dirty)
    }
    if (saveBtn) {
      saveBtn.classList.toggle('is-pulse', cmsState.dirty)
    }
    if (versionMetaEl) {
      versionMetaEl.textContent = cmsState.version > 0
        ? `当前线上版本 v${cmsState.version} · 更新于 ${fmtTime(cmsState.updatedAt)}`
        : '默认出厂内容 · 编辑后点击「保存并发布」立即生效'
    }
    renderSidebar()
  }

  /* =========================================================
     上传图片 API
     ========================================================= */
  async function uploadSingleFile(file) {
    const payload = await prepareImagePayload(file)
    const data = await apiJson('/api/admin/cms/media', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })
    if (data.item) {
      cmsState.uploadedMedia.unshift(data.item)
      renderMediaLibrary()
      if (pickerModal?.classList.contains('is-open')) renderPickerGrid()
      return data.item
    }
    throw new Error('上传失败')
  }

  /* =========================================================
     渲染左侧栏目树
     ========================================================= */
  function renderSidebar() {
    if (!pageListEl) return
    const q = cmsState.pageFilter.trim().toLowerCase()
    const html = PAGE_GROUPS.map((grp) => {
      const items = grp.ids
        .map((id) => getPageSchema(id))
        .filter(Boolean)
        .filter((p) => {
          if (!q) return true
          const hay = [p.name, p.shortName, p.desc, ...(p.sections || []).map((s) => s.title)].join(' ').toLowerCase()
          return hay.includes(q)
        })
      if (!items.length) return ''
      return `
        <div class="cms-side-group">
          <div class="cms-side-gtitle">${esc(grp.title)}</div>
          ${items
            .map((p) => {
              const cnt = countPageCustomizations(p)
              const active = p.id === cmsState.activePageId ? ' is-active' : ''
              return `
                <button type="button" class="cms-side-item${active}" data-page-id="${esc(p.id)}">
                  <span class="cms-si-name">${esc(p.shortName || p.name)}</span>
                  ${cnt > 0 ? `<em class="cms-si-cnt">${cnt}</em>` : ''}
                </button>
              `
            })
            .join('')}
        </div>
      `
    }).join('')

    pageListEl.innerHTML = html || '<div class="cms-side-empty">未匹配到相关栏目</div>'
  }

  /* =========================================================
     渲染通用图片输入控件 HTML
     ========================================================= */
  function renderImageControlHtml({ idAttr, keyAttr, value, defaultValue, label, hint, dataAttrs = '' }) {
    const curVal = value || defaultValue || ''
    const isMod = defaultValue && curVal !== defaultValue
    return `
      <div class="cms-field is-img-field${isMod ? ' is-modified' : ''}">
        <div class="cms-field-head">
          <label for="${esc(idAttr)}">${esc(label)}</label>
          <div class="cms-field-badges">
            ${isMod ? '<span class="mod-tag">已修改</span>' : ''}
            ${defaultValue && isMod ? `<button type="button" class="link-reset" data-reset-img="${esc(keyAttr)}" ${dataAttrs}>还原默认</button>` : ''}
          </div>
        </div>
        <div class="img-editor-box" data-drop-key="${esc(keyAttr)}" ${dataAttrs}>
          <div class="img-preview-thumb" title="支持拖拽新图片至此区域直接上传">
            <img src="${esc(curVal)}" alt="" onerror="this.style.opacity=0.25" />
          </div>
          <div class="img-editor-right">
            <input type="text" id="${esc(idAttr)}" class="cms-img-input" data-field-key="${esc(keyAttr)}" ${dataAttrs} value="${esc(curVal)}" placeholder="/images/... 或 /api/media/... 或 https://..." />
            <div class="img-editor-btns">
              <label class="op-btn" style="cursor:pointer">
                <span>本地上传</span>
                <input type="file" accept="image/*" class="cms-inline-upload" data-upload-key="${esc(keyAttr)}" ${dataAttrs} hidden />
              </label>
              <button type="button" class="op-btn" data-pick-img="${esc(keyAttr)}" ${dataAttrs}>从图库选择</button>
              ${defaultValue ? `<button type="button" class="op-btn" data-reset-img="${esc(keyAttr)}" ${dataAttrs}>恢复原图</button>` : ''}
            </div>
            ${hint ? `<small class="cms-field-hint">${esc(hint)}</small>` : ''}
          </div>
        </div>
      </div>
    `
  }

  /* =========================================================
     渲染富集合编辑器：首页 Hero 4 屏轮播
     ========================================================= */
  function renderHeroSlidesEditor() {
    const slides = getCollectionData('heroSlides')
    const idx = Math.min(cmsState.activeHeroIdx, slides.length - 1)
    const s = slides[idx] || DEFAULT_HERO_SLIDES[0]
    const def = DEFAULT_HERO_SLIDES[idx] || DEFAULT_HERO_SLIDES[0]

    return `
      <section class="card cms-sec-card">
        <div class="cms-sec-head">
          <div>
            <h3>首屏 Banner · 四大场景能力轮播（共 4 屏）</h3>
            <p>可分别编辑每屏的主副标题、导语、亮点标签、主次按钮及右侧 3D 主视觉配图。</p>
          </div>
          <button type="button" class="op-btn" data-reset-col="heroSlides">恢复 4 屏默认</button>
        </div>

        <div class="sub-tabs" data-subtab-group="hero">
          ${slides
            .map((sl, i) => `<button type="button" class="${i === idx ? 'is-active' : ''}" data-hero-tab="${i}">0${i + 1} · ${esc((sl.titleLine1 || '').slice(0, 14))}</button>`)
            .join('')}
        </div>

        <div class="cms-fields-grid" data-hero-form="${idx}">
          ${renderImageControlHtml({
            idAttr: `hero-img-${idx}`,
            keyAttr: `__hero__.${idx}.img`,
            value: s.img,
            defaultValue: def.img,
            label: `第 ${idx + 1} 屏右侧主视觉配图`,
            hint: '建议 16:9 横版深底科技主视觉（1344×756 或 1920×1080）。'
          })}
          <div class="cms-field">
            <label>顶部徽标短签</label>
            <input type="text" data-hero-prop="badgeTag" value="${esc(s.badgeTag)}" />
          </div>
          <div class="cms-field">
            <label>顶部徽标说明</label>
            <input type="text" data-hero-prop="badgeSub" value="${esc(s.badgeSub)}" />
          </div>
          <div class="cms-field">
            <label>主标题第一行</label>
            <input type="text" data-hero-prop="titleLine1" value="${esc(s.titleLine1)}" />
          </div>
          <div class="cms-field">
            <label>主标题第二行（渐变高亮）</label>
            <input type="text" data-hero-prop="titleLine2" value="${esc(s.titleLine2)}" />
          </div>
          <div class="cms-field is-full">
            <label>副标题描述</label>
            <textarea rows="2" data-hero-prop="sub">${esc(s.sub)}</textarea>
          </div>
          <div class="cms-field is-full">
            <label>3 个核心亮点标签（用中文顿号或竖线 “|” 分隔）</label>
            <input type="text" data-hero-prop="highlights" value="${esc((s.highlights || []).join(' | '))}" />
          </div>
          <div class="cms-field">
            <label>主按钮文字</label>
            <input type="text" data-hero-prop="primaryText" value="${esc(s.primaryText)}" />
          </div>
          <div class="cms-field">
            <label>主按钮跳转链接</label>
            <input type="text" data-hero-prop="primaryHref" value="${esc(s.primaryHref)}" />
          </div>
          <div class="cms-field">
            <label>次按钮文字</label>
            <input type="text" data-hero-prop="secondaryText" value="${esc(s.secondaryText)}" />
          </div>
          <div class="cms-field">
            <label>次按钮跳转链接</label>
            <input type="text" data-hero-prop="secondaryHref" value="${esc(s.secondaryHref)}" />
          </div>
        </div>
      </section>
    `
  }

  /* =========================================================
     渲染富集合编辑器：首页「一张图」5 大场景
     ========================================================= */
  function renderPlatformStepsEditor() {
    const steps = getCollectionData('platformSteps')
    const idx = Math.min(cmsState.activeStepIdx, steps.length - 1)
    const st = steps[idx] || DEFAULT_PLATFORM_STEPS[0]
    const def = DEFAULT_PLATFORM_STEPS[idx] || DEFAULT_PLATFORM_STEPS[0]

    const pointsText = (st.points || []).map(([k, v]) => `${k}${v}`).join('\n')
    const metricsText = (st.metrics || []).map(([v, l]) => `${v} | ${l}`).join('\n')

    return `
      <section class="card cms-sec-card">
        <div class="cms-sec-head">
          <div>
            <h3>板块一 · 智慧造船厂安全管控“一张图”五大场景</h3>
            <p>逐一维护 5 大场景的导航标签、核心价值文案、要点指标、闭环流程与右侧 3D 场景插图。</p>
          </div>
          <button type="button" class="op-btn" data-reset-col="platformSteps">恢复 5 场景默认</button>
        </div>

        <div class="sub-tabs" data-subtab-group="step">
          ${steps
            .map((it, i) => `<button type="button" class="${i === idx ? 'is-active' : ''}" data-step-tab="${i}">0${i + 1} · ${esc(it.label || '')}</button>`)
            .join('')}
        </div>

        <div class="cms-fields-grid" data-step-form="${idx}">
          ${renderImageControlHtml({
            idAttr: `step-img-${idx}`,
            keyAttr: `__step__.${idx}.src`,
            value: st.src,
            defaultValue: def.src,
            label: `场景 0${idx + 1} 右侧 3D 场景配图`,
            hint: '推荐纯白底 3D 等轴测设计图（16:9），自动与浅色展台无缝融合。'
          })}
          <div class="cms-field">
            <label>顶部标签主名</label>
            <input type="text" data-step-prop="label" value="${esc(st.label || '')}" />
          </div>
          <div class="cms-field">
            <label>顶部标签副说明</label>
            <input type="text" data-step-prop="tabSub" value="${esc(st.tabSub || def.tabSub || '')}" />
          </div>
          <div class="cms-field">
            <label>左侧场景胶囊标签</label>
            <input type="text" data-step-prop="tag" value="${esc(st.tag || '')}" />
          </div>
          <div class="cms-field">
            <label>右侧视窗顶栏标题</label>
            <input type="text" data-step-prop="screenTitle" value="${esc(st.screenTitle || '')}" />
          </div>
          <div class="cms-field is-full">
            <label>场景大标题</label>
            <input type="text" data-step-prop="title" value="${esc(st.title || '')}" />
          </div>
          <div class="cms-field is-full">
            <label>场景简介描述</label>
            <textarea rows="2" data-step-prop="desc">${esc(st.desc || '')}</textarea>
          </div>
          <div class="cms-field is-full">
            <label>核心要点（每行 1 条，建议用中文冒号“：”区分加粗前缀与正文）</label>
            <textarea rows="3" data-step-prop="points">${esc(pointsText)}</textarea>
          </div>
          <div class="cms-field">
            <label>3 项核心指标（每行 1 项，格式：数值 | 说明）</label>
            <textarea rows="3" data-step-prop="metrics">${esc(metricsText)}</textarea>
          </div>
          <div class="cms-field">
            <label>底部 3 步闭环流程（用竖线 “|” 分隔）</label>
            <textarea rows="3" data-step-prop="flow">${esc((st.flow || []).join(' | '))}</textarea>
          </div>
        </div>
      </section>
    `
  }

  /* =========================================================
     渲染富集合编辑器：成功案例动态列表（支持增删改排）
     ========================================================= */
  function renderCasesManager() {
    const items = getCollectionData('cases')
    const catMap = Object.fromEntries(CASE_CATS.map((c) => [c.value, c.label]))
    return `
      <section class="card cms-sec-card">
        <div class="cms-sec-head">
          <div>
            <h3>成功案例库（共 ${items.length} 条 · 支持新增、编辑详情、换图与排序）</h3>
            <p>勾选「旗舰标杆」的案例将展示在成功案例页顶部大图区，其余案例自动按分类网格排列并支持弹窗查看详情。</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button type="button" class="op-btn" data-reset-col="cases">恢复默认案例</button>
            <button type="button" class="btn btn-primary btn-sm" id="addCaseBtn">+ 新增案例</button>
          </div>
        </div>

        <div class="col-list">
          ${items
            .map(
              (c, i) => `
              <div class="col-row">
                <img class="col-thumb" src="${esc(c.img)}" alt="" />
                <div class="col-info">
                  <div class="col-badges">
                    ${c.featured ? '<span class="chip green">顶部旗舰标杆</span>' : ''}
                    <span class="chip">${esc(catMap[c.cat] || c.cat)}</span>
                    ${c.tag ? `<span class="col-subtag">${esc(c.tag)}</span>` : ''}
                  </div>
                  <h4>${esc(c.title)}</h4>
                  <p>${esc(c.summary || c.desc || '')}</p>
                </div>
                <div class="col-ops">
                  <button type="button" class="op-btn" data-col-act="up" data-col="cases" data-idx="${i}" ${i === 0 ? 'disabled' : ''}>上移</button>
                  <button type="button" class="op-btn" data-col-act="down" data-col="cases" data-idx="${i}" ${i === items.length - 1 ? 'disabled' : ''}>下移</button>
                  <button type="button" class="op-btn" data-col-act="edit" data-col="cases" data-idx="${i}">编辑 / 换图</button>
                  <button type="button" class="op-btn is-del" data-col-act="del" data-col="cases" data-idx="${i}">删除</button>
                </div>
              </div>
            `
            )
            .join('')}
        </div>
      </section>
    `
  }

  /* =========================================================
     渲染富集合编辑器：新闻动态文章库（支持增删改排）
     ========================================================= */
  function renderNewsManager() {
    const items = getCollectionData('news')
    const catMap = Object.fromEntries(NEWS_CATS.map((c) => [c.value, c.label]))
    return `
      <section class="card cms-sec-card">
        <div class="cms-sec-head">
          <div>
            <h3>新闻动态文章库（共 ${items.length} 篇 · 支持发布、设头条、换图与编辑正文）</h3>
            <p>勾选「头条置顶」的文章将展示在新闻动态页顶部大图头条卡，其余文章按列表依次展示并支持点击阅读全文。</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button type="button" class="op-btn" data-reset-col="news">恢复默认文章</button>
            <button type="button" class="btn btn-primary btn-sm" id="addNewsBtn">+ 发布新文章</button>
          </div>
        </div>

        <div class="col-list">
          ${items
            .map(
              (a, i) => `
              <div class="col-row">
                <img class="col-thumb" src="${esc(a.img)}" alt="" />
                <div class="col-info">
                  <div class="col-badges">
                    ${a.featured ? '<span class="chip green">顶部头条</span>' : ''}
                    <span class="chip">${esc(a.catLabel || catMap[a.cat] || '企业要闻')}</span>
                    <span class="col-subtag mono">${esc(a.date || '')}</span>
                  </div>
                  <h4>${esc(a.title)}</h4>
                  <p>${esc(a.summary || '')}</p>
                </div>
                <div class="col-ops">
                  <button type="button" class="op-btn" data-col-act="up" data-col="news" data-idx="${i}" ${i === 0 ? 'disabled' : ''}>上移</button>
                  <button type="button" class="op-btn" data-col-act="down" data-col="news" data-idx="${i}" ${i === items.length - 1 ? 'disabled' : ''}>下移</button>
                  <button type="button" class="op-btn" data-col-act="edit" data-col="news" data-idx="${i}">编辑 / 换图</button>
                  <button type="button" class="op-btn is-del" data-col-act="del" data-col="news" data-idx="${i}">删除</button>
                </div>
              </div>
            `
            )
            .join('')}
        </div>
      </section>
    `
  }

  /* =========================================================
     渲染右侧编辑区（当前选中栏目）
     ========================================================= */
  function renderActivePage() {
    const page = getPageSchema(cmsState.activePageId)
    if (!page || !editorBodyEl) return

    curTitleEl.textContent = page.name
    curDescEl.textContent = page.desc || ''
    previewLinkEl.href = page.url || '/index.html'

    const blocks = []

    // 1. 优先渲染富结构集合编辑器（案例库、新闻库）
    if (page.id === 'cases') {
      blocks.push(renderCasesManager())
    }
    if (page.id === 'news') {
      blocks.push(renderNewsManager())
    }

    // 2. 渲染声明式模块卡片（首页在「产品中心与一张图」后嵌入 5 场景互动编辑器）
    for (const sec of page.sections || []) {
      const fieldsHtml = (sec.fields || [])
        .map((f) => {
          const curVal = cmsState.draftOverrides[f.key] !== undefined ? cmsState.draftOverrides[f.key] : f.defaultValue
          const isMod = cmsState.draftOverrides[f.key] !== undefined && cmsState.draftOverrides[f.key] !== f.defaultValue
          const idAttr = `f_${f.key.replace(/[^a-zA-Z0-9_-]/g, '_')}`

          if (f.type === 'image') {
            return renderImageControlHtml({
              idAttr,
              keyAttr: f.key,
              value: curVal,
              defaultValue: f.defaultValue,
              label: f.label,
              hint: f.hint
            })
          }

          const fullCls = f.type === 'textarea' || f.type === 'link' ? ' is-full' : ''
          return `
            <div class="cms-field${fullCls}${isMod ? ' is-modified' : ''}">
              <div class="cms-field-head">
                <label for="${esc(idAttr)}">${esc(f.label)}</label>
                <div class="cms-field-badges">
                  ${isMod ? '<span class="mod-tag">已修改</span>' : ''}
                  ${isMod ? `<button type="button" class="link-reset" data-reset-field="${esc(f.key)}">还原</button>` : ''}
                </div>
              </div>
              ${
                f.type === 'textarea'
                  ? `<textarea id="${esc(idAttr)}" rows="2" data-field-key="${esc(f.key)}">${esc(curVal)}</textarea>`
                  : `<input type="text" id="${esc(idAttr)}" data-field-key="${esc(f.key)}" value="${esc(curVal)}" />`
              }
              ${f.hint ? `<small class="cms-field-hint">${esc(f.hint)}</small>` : ''}
            </div>
          `
        })
        .join('')

      blocks.push(`
        <section class="card cms-sec-card">
          <div class="cms-sec-head">
            <div>
              <h3>${esc(sec.title)}</h3>
              ${sec.desc ? `<p>${esc(sec.desc)}</p>` : ''}
            </div>
            <button type="button" class="op-btn" data-reset-sec="${esc(sec.id)}">重置本模块</button>
          </div>
          ${sec.note ? `<div class="cms-sec-note">${esc(sec.note)}</div>` : ''}
          <div class="cms-fields-grid">${fieldsHtml}</div>
        </section>
      `)

      if (page.id === 'index' && sec.id === 'index.productsHead') {
        blocks.push(renderPlatformStepsEditor())
      }
    }

    editorBodyEl.innerHTML = blocks.join('')
  }

  /* =========================================================
     统一处理字段值更新（含 __hero__ / __step__ 特殊图片键）
     ========================================================= */
  function setFieldValueByKey(key, val) {
    if (key.startsWith('__hero__.')) {
      const [, idxStr, prop] = key.split('.')
      const list = ensureDraftCollection('heroSlides')
      const idx = Number(idxStr)
      if (list[idx]) {
        list[idx][prop] = val
        computeDirty()
        renderActivePage()
      }
      return
    }
    if (key.startsWith('__step__.')) {
      const [, idxStr, prop] = key.split('.')
      const list = ensureDraftCollection('platformSteps')
      const idx = Number(idxStr)
      if (list[idx]) {
        list[idx][prop] = val
        computeDirty()
        renderActivePage()
      }
      return
    }

    const page = getPageSchema(cmsState.activePageId)
    let defVal = null
    for (const sec of page?.sections || []) {
      const f = sec.fields.find((x) => x.key === key)
      if (f) {
        defVal = f.defaultValue
        break
      }
    }
    if (defVal !== null && val === defVal) {
      delete cmsState.draftOverrides[key]
    } else {
      cmsState.draftOverrides[key] = val
    }
    computeDirty()
  }

  /* =========================================================
     案例 / 新闻编辑弹窗
     ========================================================= */
  function openCaseModal(idx) {
    const list = getCollectionData('cases')
    const isNew = idx === -1
    const item = isNew
      ? {
          id: `c_${Date.now().toString(36)}`,
          cat: 'shipyard',
          featured: false,
          img: '/images/hero-shipyard-day.jpg',
          tag: '智慧造船厂',
          tags: ['智慧造船厂', '安全管控'],
          title: '',
          summary: '',
          desc: '',
          metrics: [['100%', '核心交付'], ['-60%', '效率提升'], ['7×24h', '稳定运行']],
          pains: ['请填写项目核心业务痛点'],
          sols: ['请填写中福云落地方案要点']
        }
      : clone(list[idx])

    itemDlgTitle.textContent = isNew ? '新增成功案例' : '编辑成功案例'
    itemEditorForm.dataset.mode = 'cases'
    itemEditorForm.dataset.idx = String(idx)
    itemEditorForm.dataset.itemId = item.id

    itemEditorForm.innerHTML = `
      <div class="cms-fields-grid">
        <div class="cms-field is-img-field">
          <label>案例封面配图</label>
          <div class="img-editor-box">
            <div class="img-preview-thumb"><img id="ieImgPreview" src="${esc(item.img)}" alt="" /></div>
            <div class="img-editor-right">
              <input type="text" name="img" id="ieImgInput" value="${esc(item.img)}" required />
              <div class="img-editor-btns">
                <label class="op-btn" style="cursor:pointer">
                  <span>本地上传</span>
                  <input type="file" accept="image/*" id="ieImgUpload" hidden />
                </label>
                <button type="button" class="op-btn" id="ieImgPickBtn">从图库选择</button>
              </div>
            </div>
          </div>
        </div>
        <div class="cms-field is-full">
          <label>案例标题 *</label>
          <input type="text" name="title" value="${esc(item.title)}" placeholder="例如：某大型船舶制造集团 · 全厂区安全管控一体化平台" required />
        </div>
        <div class="cms-field">
          <label>所属行业分类</label>
          <select name="cat">
            ${CASE_CATS.map((c) => `<option value="${c.value}"${item.cat === c.value ? ' selected' : ''}>${esc(c.label)}</option>`).join('')}
          </select>
        </div>
        <div class="cms-field">
          <label>卡片角标文字</label>
          <input type="text" name="tag" value="${esc(item.tag || '')}" placeholder="如：智慧造船厂 / 孪生水利" />
        </div>
        <div class="cms-field is-full">
          <label class="check-inline"><input type="checkbox" name="featured"${item.featured ? ' checked' : ''} /> <span>设为页面顶部「旗舰大案例」展示</span></label>
        </div>
        <div class="cms-field is-full">
          <label>卡片列表简述</label>
          <textarea name="summary" rows="2">${esc(item.summary || '')}</textarea>
        </div>
        <div class="cms-field is-full">
          <label>详情弹窗详细介绍</label>
          <textarea name="desc" rows="2">${esc(item.desc || '')}</textarea>
        </div>
        <div class="cms-field is-full">
          <label>标签列表（用逗号或 “|” 分隔）</label>
          <input type="text" name="tags" value="${esc((item.tags || []).join(' | '))}" />
        </div>
        <div class="cms-field is-full">
          <label>3 项量化指标（每行 1 项，格式：数值 | 说明）</label>
          <textarea name="metrics" rows="3">${esc((item.metrics || []).map(([v, l]) => `${v} | ${l}`).join('\n'))}</textarea>
        </div>
        <div class="cms-field">
          <label>核心挑战（每行 1 条）</label>
          <textarea name="pains" rows="3">${esc((item.pains || []).join('\n'))}</textarea>
        </div>
        <div class="cms-field">
          <label>中福云方案（每行 1 条）</label>
          <textarea name="sols" rows="3">${esc((item.sols || []).join('\n'))}</textarea>
        </div>
      </div>
      <div class="dlg-actions">
        <span></span>
        <div style="display:flex;gap:10px">
          <button type="button" class="btn btn-outline btn-sm" id="ieCancelBtn">取消</button>
          <button type="submit" class="btn btn-primary btn-sm">确认写入草稿</button>
        </div>
      </div>
    `
    bindItemModalMediaHelpers()
    itemModal.classList.add('is-open')
    itemModal.setAttribute('aria-hidden', 'false')
  }

  function openNewsModal(idx) {
    const list = getCollectionData('news')
    const isNew = idx === -1
    const today = new Date()
    const pad = (n) => String(n).padStart(2, '0')
    const todayStr = `${today.getFullYear()}.${pad(today.getMonth() + 1)}.${pad(today.getDate())}`

    const item = isNew
      ? {
          id: `n_${Date.now().toString(36)}`,
          cat: 'company',
          catLabel: '企业要闻',
          featured: false,
          date: todayStr,
          img: '/images/hero-shipyard-day.jpg',
          title: '',
          summary: '',
          body: ['']
        }
      : clone(list[idx])

    const bodyText = (Array.isArray(item.body) ? item.body : [String(item.body || '')])
      .map((p) => (p.startsWith('<blockquote>') && p.endsWith('</blockquote>') ? `> ${p.slice(12, -13)}` : p))
      .join('\n\n')

    itemDlgTitle.textContent = isNew ? '发布新闻动态' : '编辑新闻文章'
    itemEditorForm.dataset.mode = 'news'
    itemEditorForm.dataset.idx = String(idx)
    itemEditorForm.dataset.itemId = item.id

    itemEditorForm.innerHTML = `
      <div class="cms-fields-grid">
        <div class="cms-field is-img-field">
          <label>文章封面配图</label>
          <div class="img-editor-box">
            <div class="img-preview-thumb"><img id="ieImgPreview" src="${esc(item.img)}" alt="" /></div>
            <div class="img-editor-right">
              <input type="text" name="img" id="ieImgInput" value="${esc(item.img)}" required />
              <div class="img-editor-btns">
                <label class="op-btn" style="cursor:pointer">
                  <span>本地上传</span>
                  <input type="file" accept="image/*" id="ieImgUpload" hidden />
                </label>
                <button type="button" class="op-btn" id="ieImgPickBtn">从图库选择</button>
              </div>
            </div>
          </div>
        </div>
        <div class="cms-field is-full">
          <label>文章标题 *</label>
          <input type="text" name="title" value="${esc(item.title)}" placeholder="请输入新闻或技术专栏标题" required />
        </div>
        <div class="cms-field">
          <label>文章分类</label>
          <select name="cat">
            ${NEWS_CATS.map((c) => `<option value="${c.value}"${item.cat === c.value ? ' selected' : ''}>${esc(c.label)}</option>`).join('')}
          </select>
        </div>
        <div class="cms-field">
          <label>列表角标短签（可选）</label>
          <input type="text" name="catLabel" value="${esc(item.catLabel || '')}" placeholder="如：企业要闻 / 标杆上线 / 权威认证" />
        </div>
        <div class="cms-field">
          <label>发布时间 / 年度</label>
          <input type="text" name="date" value="${esc(item.date || todayStr)}" placeholder="例如：2026 年度 或 2026.05.20" />
        </div>
        <div class="cms-field is-full">
          <label class="check-inline"><input type="checkbox" name="featured"${item.featured ? ' checked' : ''} /> <span>设为新闻页顶部「头条大图」展示</span></label>
        </div>
        <div class="cms-field is-full">
          <label>列表摘要</label>
          <textarea name="summary" rows="2">${esc(item.summary || '')}</textarea>
        </div>
        <div class="cms-field is-full">
          <label>正文内容（空行分段，行首加 “&gt; ” 可生成重点引用框）</label>
          <textarea name="body" rows="6">${esc(bodyText)}</textarea>
        </div>
      </div>
      <div class="dlg-actions">
        <span></span>
        <div style="display:flex;gap:10px">
          <button type="button" class="btn btn-outline btn-sm" id="ieCancelBtn">取消</button>
          <button type="submit" class="btn btn-primary btn-sm">确认写入草稿</button>
        </div>
      </div>
    `
    bindItemModalMediaHelpers()
    itemModal.classList.add('is-open')
    itemModal.setAttribute('aria-hidden', 'false')
  }

  function bindItemModalMediaHelpers() {
    const inp = document.getElementById('ieImgInput')
    const prev = document.getElementById('ieImgPreview')
    const up = document.getElementById('ieImgUpload')
    const pick = document.getElementById('ieImgPickBtn')
    const cancel = document.getElementById('ieCancelBtn')

    inp?.addEventListener('input', () => {
      if (prev) prev.src = inp.value.trim()
    })
    up?.addEventListener('change', async () => {
      const f = up.files?.[0]
      if (!f) return
      try {
        showToast('正在上传图片...')
        const item = await uploadSingleFile(f)
        inp.value = item.url
        prev.src = item.url
        showToast('图片上传成功')
      } catch (err) {
        showToast(err.message || '图片上传失败')
      } finally {
        up.value = ''
      }
    })
    pick?.addEventListener('click', () => {
      openMediaPicker((url) => {
        inp.value = url
        prev.src = url
      })
    })
    cancel?.addEventListener('click', closeItemModal)
  }

  function closeItemModal() {
    itemModal?.classList.remove('is-open')
    itemModal?.setAttribute('aria-hidden', 'true')
  }

  /* =========================================================
     媒体素材库 & 媒体选择弹窗
     ========================================================= */
  function renderMediaLibrary() {
    if (uploadedCountEl) uploadedCountEl.textContent = String(cmsState.uploadedMedia.length)
    if (builtinCountEl) builtinCountEl.textContent = String(BUILTIN_MEDIA.length)
    if (!mediaGridEl) return

    const q = cmsState.mediaQuery.trim().toLowerCase()
    if (cmsState.mediaTab === 'uploaded') {
      const list = cmsState.uploadedMedia.filter((m) => !q || (m.filename + m.id).toLowerCase().includes(q))
      if (!list.length) {
        mediaGridEl.innerHTML = '<div class="media-empty">暂无上传素材，拖拽或点击「上传新图片」即可入库。</div>'
        return
      }
      mediaGridEl.innerHTML = list
        .map(
          (m) => `
          <div class="media-card">
            <div class="mc-thumb"><img src="${esc(m.url)}" alt="${esc(m.filename)}" loading="lazy" /></div>
            <div class="mc-body">
              <b title="${esc(m.filename)}">${esc(m.filename)}</b>
              <small>${fmtSize(m.size)} · ${esc(fmtTime(m.createdAt).slice(0, 10))}</small>
              <div class="mc-ops">
                <button type="button" class="op-btn" data-copy-url="${esc(m.url)}">复制路径</button>
                <button type="button" class="op-btn is-del" data-del-media="${esc(m.id)}">删除</button>
              </div>
            </div>
          </div>
        `
        )
        .join('')
      return
    }

    const list = BUILTIN_MEDIA.filter((m) => !q || (m.name + m.group + m.url).toLowerCase().includes(q))
    mediaGridEl.innerHTML = list
      .map(
        (m) => `
        <div class="media-card">
          <div class="mc-thumb"><span class="mc-grp">${esc(m.group)}</span><img src="${esc(m.url)}" alt="${esc(m.name)}" loading="lazy" /></div>
          <div class="mc-body">
            <b title="${esc(m.name)}">${esc(m.name)}</b>
            <small class="mono">${esc(m.url)}</small>
            <div class="mc-ops">
              <button type="button" class="op-btn" data-copy-url="${esc(m.url)}">复制路径</button>
            </div>
          </div>
        </div>
      `
      )
      .join('')
  }

  function renderPickerGrid() {
    if (!pickerGridEl) return
    const q = cmsState.pickerQuery.trim().toLowerCase()
    const items =
      cmsState.pickerTab === 'uploaded'
        ? cmsState.uploadedMedia
            .filter((m) => !q || (m.filename + m.url).toLowerCase().includes(q))
            .map((m) => ({ name: m.filename, group: fmtSize(m.size), url: m.url }))
        : BUILTIN_MEDIA.filter((m) => !q || (m.name + m.group + m.url).toLowerCase().includes(q))

    if (!items.length) {
      pickerGridEl.innerHTML = '<div class="media-empty">当前列表为空，可切换图库或直接点击右上角「本地上传」。</div>'
      return
    }
    pickerGridEl.innerHTML = items
      .map(
        (m) => `
        <button type="button" class="picker-item" data-pick-url="${esc(m.url)}">
          <div class="pi-thumb"><img src="${esc(m.url)}" alt="${esc(m.name)}" loading="lazy" /></div>
          <b>${esc(m.name)}</b>
          <small>${esc(m.group)}</small>
        </button>
      `
      )
      .join('')
  }

  function openMediaPicker(cb) {
    cmsState.pickerCallback = cb
    cmsState.pickerQuery = ''
    if (pickerSearchEl) pickerSearchEl.value = ''
    renderPickerGrid()
    pickerModal.classList.add('is-open')
    pickerModal.setAttribute('aria-hidden', 'false')
  }

  function closeMediaPicker() {
    pickerModal?.classList.remove('is-open')
    pickerModal?.setAttribute('aria-hidden', 'true')
    cmsState.pickerCallback = null
  }

  /* =========================================================
     加载、保存、重置、导入导出
     ========================================================= */
  async function loadAll() {
    const [cmsData, mediaData] = await Promise.all([
      apiJson('/api/admin/cms/content'),
      apiJson('/api/admin/cms/media')
    ])
    cmsState.version = Number(cmsData.version) || 0
    cmsState.updatedAt = cmsData.updatedAt || ''
    cmsState.savedOverrides = clone(cmsData.overrides || {})
    cmsState.savedCollections = clone(cmsData.collections || {})
    cmsState.draftOverrides = clone(cmsData.overrides || {})
    cmsState.draftCollections = clone(cmsData.collections || {})
    cmsState.uploadedMedia = mediaData.items || []
    cmsState.dirty = false
    cmsState.loaded = true

    renderSidebar()
    renderActivePage()
    renderMediaLibrary()
    updateStatusIndicators()
  }

  async function saveChanges() {
    if (!saveBtn) return
    saveBtn.disabled = true
    try {
      const data = await apiJson('/api/admin/cms/content', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'replace',
          overrides: cmsState.draftOverrides,
          collections: cmsState.draftCollections
        })
      })
      cmsState.version = Number(data.version) || 0
      cmsState.updatedAt = data.updatedAt || ''
      cmsState.savedOverrides = clone(data.overrides || {})
      cmsState.savedCollections = clone(data.collections || {})
      cmsState.draftOverrides = clone(data.overrides || {})
      cmsState.draftCollections = clone(data.collections || {})
      cmsState.dirty = false
      // 同步清掉本浏览器前台缓存，点预览立即见效
      try { sessionStorage.removeItem('zfy_cms_cache_v1') } catch {}
      updateStatusIndicators()
      showToast(`发布成功（v${cmsState.version}），前台页面已实时生效`)
    } catch (err) {
      if (err.message !== 'AUTH_EXPIRED') showToast(err.message || '保存失败')
    } finally {
      saveBtn.disabled = false
    }
  }

  async function resetActivePage() {
    const page = getPageSchema(cmsState.activePageId)
    if (!page) return
    if (!confirm(`确定恢复「${page.name}」的全部文字与配图为出厂默认吗？`)) return
    for (const sec of page.sections || []) {
      for (const f of sec.fields || []) delete cmsState.draftOverrides[f.key]
    }
    for (const colName of page.collections || []) {
      delete cmsState.draftCollections[colName]
    }
    computeDirty()
    renderActivePage()
    await saveChanges()
  }

  async function resetAllSite() {
    if (!confirm('确定将全站所有栏目的文字、配图、案例与新闻恢复为出厂默认吗？此操作不可撤销（建议先导出配置备份）。')) return
    try {
      const data = await apiJson('/api/admin/cms/reset', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({})
      })
      cmsState.version = Number(data.version) || 0
      cmsState.updatedAt = data.updatedAt || ''
      cmsState.savedOverrides = {}
      cmsState.savedCollections = {}
      cmsState.draftOverrides = {}
      cmsState.draftCollections = {}
      cmsState.dirty = false
      try { sessionStorage.removeItem('zfy_cms_cache_v1') } catch {}
      renderActivePage()
      updateStatusIndicators()
      showToast('已恢复全站出厂默认内容')
    } catch (err) {
      if (err.message !== 'AUTH_EXPIRED') showToast(err.message || '重置失败')
    }
  }

  /* =========================================================
     事件绑定
     ========================================================= */
  pageListEl?.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-page-id]')
    if (!btn) return
    cmsState.activePageId = btn.dataset.pageId
    renderSidebar()
    renderActivePage()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  })

  pageSearchEl?.addEventListener('input', () => {
    cmsState.pageFilter = pageSearchEl.value
    renderSidebar()
  })

  saveBtn?.addEventListener('click', saveChanges)
  resetPageBtn?.addEventListener('click', resetActivePage)
  resetAllBtn?.addEventListener('click', resetAllSite)

  // Cmd/Ctrl + S 快捷保存发布
  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 's') {
      const cmsView = document.getElementById('viewCms')
      if (cmsView && !cmsView.hidden && cmsState.loaded) {
        e.preventDefault()
        saveChanges()
      }
    }
    if (e.key === 'Escape') {
      if (pickerModal?.classList.contains('is-open')) closeMediaPicker()
      else if (itemModal?.classList.contains('is-open')) closeItemModal()
    }
  })

  // 编辑器区统一事件委托：输入变化
  editorBodyEl?.addEventListener('input', (e) => {
    const el = e.target
    // 1. Hero 轮播表单字段
    if (el.dataset.heroProp) {
      const form = el.closest('[data-hero-form]')
      const idx = Number(form?.dataset.heroForm)
      const list = ensureDraftCollection('heroSlides')
      if (list[idx]) {
        const prop = el.dataset.heroProp
        if (prop === 'highlights') {
          list[idx][prop] = el.value.split(/[|、,，]/).map((x) => x.trim()).filter(Boolean)
        } else {
          list[idx][prop] = el.value
        }
        computeDirty()
      }
      return
    }
    // 2. 一张图 5 场景字段
    if (el.dataset.stepProp) {
      const form = el.closest('[data-step-form]')
      const idx = Number(form?.dataset.stepForm)
      const list = ensureDraftCollection('platformSteps')
      if (list[idx]) {
        const prop = el.dataset.stepProp
        if (prop === 'points') {
          list[idx].points = el.value
            .split(/\r?\n/)
            .map((line) => line.trim())
            .filter(Boolean)
            .map((line) => {
              const i = line.indexOf('：')
              if (i > 0) return [line.slice(0, i + 1), line.slice(i + 1).trim()]
              const j = line.indexOf(':')
              if (j > 0) return [line.slice(0, j + 1), line.slice(j + 1).trim()]
              return ['', line]
            })
        } else if (prop === 'metrics') {
          list[idx].metrics = el.value
            .split(/\r?\n/)
            .map((line) => line.trim())
            .filter(Boolean)
            .map((line) => {
              const [v, l] = line.split('|').map((x) => x.trim())
              return [v || '', l || '']
            })
        } else if (prop === 'flow') {
          list[idx].flow = el.value.split('|').map((x) => x.trim()).filter(Boolean)
        } else {
          list[idx][prop] = el.value
        }
        computeDirty()
      }
      return
    }
    // 3. 普通声明式字段（含图片 URL 手填）
    if (el.dataset.fieldKey) {
      const key = el.dataset.fieldKey
      setFieldValueByKey(key, el.value)
      if (el.classList.contains('cms-img-input')) {
        const img = el.closest('.img-editor-box')?.querySelector('.img-preview-thumb img')
        if (img) {
          img.style.opacity = '1'
          img.src = el.value.trim()
        }
      }
    }
  })

  // 编辑器区统一点击委托
  editorBodyEl?.addEventListener('click', (e) => {
    const heroTab = e.target.closest('button[data-hero-tab]')
    if (heroTab) {
      cmsState.activeHeroIdx = Number(heroTab.dataset.heroTab)
      renderActivePage()
      return
    }
    const stepTab = e.target.closest('button[data-step-tab]')
    if (stepTab) {
      cmsState.activeStepIdx = Number(stepTab.dataset.stepTab)
      renderActivePage()
      return
    }
    const pickBtn = e.target.closest('button[data-pick-img]')
    if (pickBtn) {
      const key = pickBtn.dataset.pickImg
      openMediaPicker((url) => {
        setFieldValueByKey(key, url)
        renderActivePage()
      })
      return
    }
    const resetImgBtn = e.target.closest('button[data-reset-img]')
    if (resetImgBtn) {
      const key = resetImgBtn.dataset.resetImg
      if (key.startsWith('__hero__.')) {
        const idx = Number(key.split('.')[1])
        setFieldValueByKey(key, DEFAULT_HERO_SLIDES[idx]?.img || '')
      } else if (key.startsWith('__step__.')) {
        const idx = Number(key.split('.')[1])
        setFieldValueByKey(key, DEFAULT_PLATFORM_STEPS[idx]?.src || '')
      } else {
        delete cmsState.draftOverrides[key]
        computeDirty()
        renderActivePage()
      }
      return
    }
    const resetFieldBtn = e.target.closest('button[data-reset-field]')
    if (resetFieldBtn) {
      delete cmsState.draftOverrides[resetFieldBtn.dataset.resetField]
      computeDirty()
      renderActivePage()
      return
    }
    const resetSecBtn = e.target.closest('button[data-reset-sec]')
    if (resetSecBtn) {
      const page = getPageSchema(cmsState.activePageId)
      const sec = page?.sections.find((s) => s.id === resetSecBtn.dataset.resetSec)
      if (sec) {
        for (const f of sec.fields) delete cmsState.draftOverrides[f.key]
        computeDirty()
        renderActivePage()
        showToast('已重置本模块草稿（点击「保存并发布」后生效）')
      }
      return
    }
    const resetColBtn = e.target.closest('button[data-reset-col]')
    if (resetColBtn) {
      const colName = resetColBtn.dataset.resetCol
      if (!confirm('确定恢复该模块为默认数据吗？')) return
      delete cmsState.draftCollections[colName]
      computeDirty()
      renderActivePage()
      showToast('已恢复默认草稿（点击「保存并发布」后生效）')
      return
    }
    if (e.target.closest('#addCaseBtn')) {
      openCaseModal(-1)
      return
    }
    if (e.target.closest('#addNewsBtn')) {
      openNewsModal(-1)
      return
    }
    const colAct = e.target.closest('button[data-col-act]')
    if (colAct) {
      const { colAct: act, col, idx: idxStr } = colAct.dataset
      const idx = Number(idxStr)
      if (act === 'edit') {
        if (col === 'cases') openCaseModal(idx)
        if (col === 'news') openNewsModal(idx)
        return
      }
      const list = ensureDraftCollection(col)
      if (act === 'up' && idx > 0) {
        ;[list[idx - 1], list[idx]] = [list[idx], list[idx - 1]]
      } else if (act === 'down' && idx < list.length - 1) {
        ;[list[idx], list[idx + 1]] = [list[idx + 1], list[idx]]
      } else if (act === 'del') {
        if (list.length <= 1) {
          showToast('至少保留 1 条展示内容')
          return
        }
        if (!confirm(`确定删除「${list[idx]?.title}」吗？`)) return
        list.splice(idx, 1)
      }
      computeDirty()
      renderActivePage()
    }
  })

  // 编辑器内图片就地上传
  editorBodyEl?.addEventListener('change', async (e) => {
    const inp = e.target.closest('input.cms-inline-upload')
    if (!inp) return
    const f = inp.files?.[0]
    if (!f) return
    const key = inp.dataset.uploadKey
    try {
      showToast('正在上传配图...')
      const item = await uploadSingleFile(f)
      setFieldValueByKey(key, item.url)
      renderActivePage()
      showToast('配图上传成功，记得点击「保存并发布」')
    } catch (err) {
      if (err.message !== 'AUTH_EXPIRED') showToast(err.message || '上传失败')
    } finally {
      inp.value = ''
    }
  })

  // 编辑器内图片框拖拽上传
  editorBodyEl?.addEventListener('dragover', (e) => {
    const box = e.target.closest('.img-editor-box[data-drop-key]')
    if (!box) return
    e.preventDefault()
    box.classList.add('is-dragover')
  })
  editorBodyEl?.addEventListener('dragleave', (e) => {
    const box = e.target.closest('.img-editor-box[data-drop-key]')
    box?.classList.remove('is-dragover')
  })
  editorBodyEl?.addEventListener('drop', async (e) => {
    const box = e.target.closest('.img-editor-box[data-drop-key]')
    if (!box) return
    e.preventDefault()
    box.classList.remove('is-dragover')
    const f = e.dataTransfer?.files?.[0]
    if (!f) return
    try {
      showToast('正在上传拖入的图片...')
      const item = await uploadSingleFile(f)
      setFieldValueByKey(box.dataset.dropKey, item.url)
      renderActivePage()
      showToast('配图替换成功，点击「保存并发布」即可上线')
    } catch (err) {
      if (err.message !== 'AUTH_EXPIRED') showToast(err.message || '上传失败')
    }
  })

  // 案例/新闻编辑弹窗提交
  itemEditorForm?.addEventListener('submit', (e) => {
    e.preventDefault()
    const mode = itemEditorForm.dataset.mode
    const idx = Number(itemEditorForm.dataset.idx)
    const fd = new FormData(itemEditorForm)
    const list = ensureDraftCollection(mode)

    if (mode === 'cases') {
      const featured = fd.get('featured') === 'on'
      const obj = {
        id: itemEditorForm.dataset.itemId || `c_${Date.now().toString(36)}`,
        cat: String(fd.get('cat') || 'shipyard'),
        featured,
        img: String(fd.get('img') || '/images/hero-shipyard-day.jpg').trim(),
        tag: String(fd.get('tag') || '').trim(),
        tags: String(fd.get('tags') || '').split(/[|、,，]/).map((x) => x.trim()).filter(Boolean),
        title: String(fd.get('title') || '').trim(),
        summary: String(fd.get('summary') || '').trim(),
        desc: String(fd.get('desc') || '').trim(),
        metrics: String(fd.get('metrics') || '')
          .split(/\r?\n/)
          .map((l) => l.trim())
          .filter(Boolean)
          .map((l) => {
            const [v, k] = l.split('|').map((x) => x.trim())
            return [v || '', k || '']
          }),
        pains: String(fd.get('pains') || '').split(/\r?\n/).map((x) => x.trim()).filter(Boolean),
        sols: String(fd.get('sols') || '').split(/\r?\n/).map((x) => x.trim()).filter(Boolean)
      }
      if (!obj.title) { showToast('请填写案例标题'); return }
      if (idx === -1) list.unshift(obj)
      else list[idx] = obj
    } else if (mode === 'news') {
      const cat = String(fd.get('cat') || 'company')
      const customLabel = String(fd.get('catLabel') || '').trim()
      const catLabel = customLabel || NEWS_CATS.find((c) => c.value === cat)?.label || '企业要闻'
      const featured = fd.get('featured') === 'on'
      if (featured) list.forEach((x) => { x.featured = false })
      const bodyParas = String(fd.get('body') || '')
        .split(/\n{2,}/)
        .map((p) => p.trim())
        .filter(Boolean)
      const obj = {
        id: itemEditorForm.dataset.itemId || `n_${Date.now().toString(36)}`,
        cat,
        catLabel,
        featured,
        date: String(fd.get('date') || '').trim(),
        img: String(fd.get('img') || '/images/hero-shipyard-day.jpg').trim(),
        title: String(fd.get('title') || '').trim(),
        summary: String(fd.get('summary') || '').trim(),
        body: bodyParas.length ? bodyParas : [String(fd.get('summary') || '').trim()]
      }
      if (!obj.title) { showToast('请填写文章标题'); return }
      if (idx === -1) list.unshift(obj)
      else list[idx] = obj
    }

    closeItemModal()
    computeDirty()
    renderActivePage()
    showToast('已更新草稿，请点击右上角「保存并发布」同步前台')
  })

  document.getElementById('closeItemDlgBtn')?.addEventListener('click', closeItemModal)
  itemModal?.addEventListener('click', (e) => { if (e.target === itemModal) closeItemModal() })

  /* =========================================================
     媒体素材库交互
     ========================================================= */
  mediaLibTabsEl?.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-lib]')
    if (!btn) return
    mediaLibTabsEl.querySelectorAll('button').forEach((b) => b.classList.remove('is-active'))
    btn.classList.add('is-active')
    cmsState.mediaTab = btn.dataset.lib
    renderMediaLibrary()
  })

  mediaSearchEl?.addEventListener('input', () => {
    cmsState.mediaQuery = mediaSearchEl.value
    renderMediaLibrary()
  })

  async function handleMultiUpload(files) {
    if (!files || !files.length) return
    let okCount = 0
    for (const f of files) {
      try {
        await uploadSingleFile(f)
        okCount += 1
      } catch (err) {
        if (err.message !== 'AUTH_EXPIRED') showToast(`${f.name}: ${err.message}`)
      }
    }
    if (okCount > 0) showToast(`成功上传 ${okCount} 张图片到素材库`)
  }

  mediaUploadInput?.addEventListener('change', async () => {
    await handleMultiUpload([...(mediaUploadInput.files || [])])
    mediaUploadInput.value = ''
  })

  mediaDropZone?.addEventListener('dragover', (e) => {
    e.preventDefault()
    mediaDropZone.classList.add('is-dragover')
  })
  mediaDropZone?.addEventListener('dragleave', () => mediaDropZone.classList.remove('is-dragover'))
  mediaDropZone?.addEventListener('drop', async (e) => {
    e.preventDefault()
    mediaDropZone.classList.remove('is-dragover')
    await handleMultiUpload([...(e.dataTransfer?.files || [])])
  })

  document.getElementById('mediaRefreshBtn')?.addEventListener('click', async () => {
    try {
      const data = await apiJson('/api/admin/cms/media')
      cmsState.uploadedMedia = data.items || []
      renderMediaLibrary()
      showToast('素材库已刷新')
    } catch (err) {
      if (err.message !== 'AUTH_EXPIRED') showToast(err.message)
    }
  })

  mediaGridEl?.addEventListener('click', async (e) => {
    const cpBtn = e.target.closest('button[data-copy-url]')
    if (cpBtn) {
      const url = cpBtn.dataset.copyUrl
      try {
        await navigator.clipboard.writeText(url)
        showToast(`已复制路径：${url}`)
      } catch {
        showToast(url)
      }
      return
    }
    const delBtn = e.target.closest('button[data-del-media]')
    if (delBtn) {
      const id = delBtn.dataset.delMedia
      if (!confirm('确定删除该上传图片吗？如某栏目正在使用此图，请先替换。')) return
      try {
        await apiJson(`/api/admin/cms/media/${encodeURIComponent(id)}`, { method: 'DELETE' })
        cmsState.uploadedMedia = cmsState.uploadedMedia.filter((x) => x.id !== id)
        renderMediaLibrary()
        showToast('已删除该素材')
      } catch (err) {
        if (err.message !== 'AUTH_EXPIRED') showToast(err.message)
      }
    }
  })

  /* 媒体选择弹窗交互 */
  document.getElementById('closePickerBtn')?.addEventListener('click', closeMediaPicker)
  pickerModal?.addEventListener('click', (e) => { if (e.target === pickerModal) closeMediaPicker() })
  pickerTabsEl?.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-lib]')
    if (!btn) return
    pickerTabsEl.querySelectorAll('button').forEach((b) => b.classList.remove('is-active'))
    btn.classList.add('is-active')
    cmsState.pickerTab = btn.dataset.lib
    renderPickerGrid()
  })
  pickerSearchEl?.addEventListener('input', () => {
    cmsState.pickerQuery = pickerSearchEl.value
    renderPickerGrid()
  })
  pickerUploadInput?.addEventListener('change', async () => {
    const f = pickerUploadInput.files?.[0]
    if (!f) return
    try {
      showToast('正在上传图片...')
      const item = await uploadSingleFile(f)
      const cb = cmsState.pickerCallback
      closeMediaPicker()
      cb?.(item.url)
      showToast('图片上传并已选用')
    } catch (err) {
      if (err.message !== 'AUTH_EXPIRED') showToast(err.message || '上传失败')
    } finally {
      pickerUploadInput.value = ''
    }
  })
  pickerGridEl?.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-pick-url]')
    if (!btn) return
    const url = btn.dataset.pickUrl
    const cb = cmsState.pickerCallback
    closeMediaPicker()
    cb?.(url)
  })

  /* 导出 / 导入配置 JSON 备份 */
  exportJsonBtn?.addEventListener('click', () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      version: cmsState.version,
      overrides: cmsState.draftOverrides,
      collections: cmsState.draftCollections
    }
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = `zfy-cms-backup-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(a.href)
    showToast('已导出官网 CMS 配置备份')
  })

  importJsonBtn?.addEventListener('click', () => importFileEl?.click())
  importFileEl?.addEventListener('change', async () => {
    const f = importFileEl.files?.[0]
    if (!f) return
    try {
      const text = await f.text()
      const parsed = JSON.parse(text)
      if (!parsed || typeof parsed !== 'object') throw new Error('JSON 格式无效')
      cmsState.draftOverrides = clone(parsed.overrides || {})
      cmsState.draftCollections = clone(parsed.collections || {})
      computeDirty()
      renderActivePage()
      showToast('配置已导入至草稿，点击「保存并发布」后正式生效')
    } catch (err) {
      showToast(`导入失败：${err.message}`)
    } finally {
      importFileEl.value = ''
    }
  })

  return {
    loadAll,
    hasUnsavedChanges: () => cmsState.dirty
  }
}
