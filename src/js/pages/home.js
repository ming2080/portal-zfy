import { initCommon } from '../common.js'
import { createAutoShowcase, openDemoLightbox } from '../demo-stage.js'
import { DEFAULT_PLATFORM_STEPS, DEFAULT_NEWS } from '../cms/defaults.js'
import { onCmsReady, isSafeMediaUrl } from '../cms/runtime.js'

initCommon()

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

/* =========================================================
   模块 01：首页 2.5D 场景科技商务动效（鼠标视差景深 + 轻量微粒光场）
   ========================================================= */
;(function initHero25DMotion() {
  const hero = document.getElementById('sec-home')
  if (!hero) return
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduceMotion) return

  // 1. 平滑鼠标 2.5D 分层视差
  const layers = [...hero.querySelectorAll('[data-depth]')]
  let targetX = 0, targetY = 0, curX = 0, curY = 0
  let visible = true

  hero.addEventListener('pointermove', (e) => {
    const r = hero.getBoundingClientRect()
    targetX = ((e.clientX - r.left) / r.width - 0.5) * 2
    targetY = ((e.clientY - r.top) / r.height - 0.5) * 2
  }, { passive: true })

  hero.addEventListener('pointerleave', () => { targetX = 0; targetY = 0 }, { passive: true })

  // 2. 轻量商务科技上升微粒与细线连接画布
  const canvas = document.getElementById('heroTechCanvas')
  const ctx = canvas?.getContext('2d')
  let w = 0, h = 0, dpr = 1
  const pts = []

  const resize = () => {
    if (!canvas) return
    dpr = Math.min(window.devicePixelRatio || 1, 2)
    w = canvas.clientWidth || hero.clientWidth
    h = canvas.clientHeight || hero.clientHeight
    canvas.width = Math.round(w * dpr)
    canvas.height = Math.round(h * dpr)
    ctx?.setTransform(dpr, 0, 0, dpr, 0, 0)
  }

  const spawn = (randomY = false) => ({
    x: w * (0.32 + Math.random() * 0.66),
    y: randomY ? h * (0.1 + Math.random() * 0.78) : h * (0.68 + Math.random() * 0.24),
    vx: (Math.random() - 0.5) * 0.22,
    vy: -(0.18 + Math.random() * 0.34),
    r: 1.1 + Math.random() * 1.7,
    a: 0.22 + Math.random() * 0.5,
    hue: Math.random() > 0.78 ? '52, 211, 153' : '125, 211, 252'
  })

  if (canvas && ctx) {
    resize()
    for (let i = 0; i < 32; i++) pts.push(spawn(true))
    addEventListener('resize', resize, { passive: true })
  }

  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      visible = entries[0]?.isIntersecting ?? true
    }, { threshold: 0.02 }).observe(hero)
  }

  const tick = () => {
    if (visible) {
      // 分层 2.5D 视差阻尼插值
      curX += (targetX - curX) * 0.06
      curY += (targetY - curY) * 0.06
      layers.forEach((el) => {
        const d = parseFloat(el.dataset.depth || '0.5')
        el.style.transform = `translate3d(${(-curX * 14 * d).toFixed(2)}px, ${(-curY * 9 * d).toFixed(2)}px, 0)`
      })

      // 绘制克制商务微粒光场
      if (ctx && w && h) {
        ctx.clearRect(0, 0, w, h)
        for (let i = 0; i < pts.length; i++) {
          const p = pts[i]
          p.x += p.vx
          p.y += p.vy
          if (p.y < h * 0.08 || p.x < w * 0.2 || p.x > w * 1.02) {
            Object.assign(p, spawn(false))
          }
          // 节点细微连线
          for (let j = i + 1; j < pts.length; j++) {
            const q = pts[j]
            const dx = p.x - q.x, dy = p.y - q.y
            const dist = dx * dx + dy * dy
            if (dist < 13500) {
              const alpha = (1 - dist / 13500) * 0.14
              ctx.strokeStyle = `rgba(125, 211, 252, ${alpha.toFixed(3)})`
              ctx.lineWidth = 0.8
              ctx.beginPath()
              ctx.moveTo(p.x, p.y)
              ctx.lineTo(q.x, q.y)
              ctx.stroke()
            }
          }
          ctx.fillStyle = `rgba(${p.hue}, ${p.a.toFixed(2)})`
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
          ctx.fill()
        }
      }
    }
    requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
})()

/* =========================================================
   模块 02：首页业务概览交互导览台（悬停即时切换 3D 聚光预览 · 点击直达业务概览页）
   ========================================================= */
;(function initHomeBizGuide() {
  const shell = document.getElementById('bizGuide')
  if (!shell) return

  const BIZ_GUIDE_DATA = [
    {
      num: '01', group: '核心技术底座', title: '软件开发', en: 'SOFTWARE ENGINE',
      desc: '自研三维实景数字孪生引擎、三大中台与信创私有化底座，支撑多行业敏捷交付。',
      tags: ['数字孪生引擎', '三大中台', '信创私有化'],
      img: '/images/biz-c4d-01.jpg', href: '/business.html#software-base', tone: 'blue'
    },
    {
      num: '02', group: '核心技术底座', title: '硬件开发', en: 'UNBRANDED HARDWARE',
      desc: '覆盖船厂防爆终端、鹿场定位项圈与环控终端、AOA 及蓝牙定位设备，全系无标交付。',
      tags: ['船厂 / 鹿场', 'AOA / 蓝牙', '全系去 LOGO'],
      img: '/images/biz-c4d-02.jpg', href: '/business.html#hardware-base', tone: 'blue'
    },
    {
      num: '03', group: '核心技术底座', title: '物联网', en: 'INDUSTRIAL AIoT',
      desc: '多源传感网络与边缘节点统一纳管，边云协同断网续跑，平滑利旧既有监控设备。',
      tags: ['传感器网络', '边云协同', '存量利旧'],
      img: '/images/biz-c4d-03.jpg', href: '/business.html#tech-core', tone: 'blue'
    },
    {
      num: '04', group: '核心技术底座', title: '人工智能', en: 'AI VISION & ALERT',
      desc: '10+ 工业安全视觉主动识别、气体趋势预警与农牧个体健康识别，适配国产算力。',
      tags: ['10+ 安全算法', '多模态感知', '私有化模型'],
      img: '/images/biz-c4d-04.jpg', href: '/business.html#tech-core', tone: 'blue'
    },
    {
      num: '05', group: '重点行业赋能', title: '智慧船厂', en: 'SMART SHIPYARD',
      desc: '全钢船舱精准防串层定位、受限空间气体联锁与特殊作业四核验，东南船厂标杆落地。',
      tags: ['船舱精准定位', '四核验联锁', '违章降 71%'],
      img: '/images/biz-c4d-05.jpg', href: '/business.html#biz-matrix', tone: 'blue'
    },
    {
      num: '06', group: '重点行业赋能', title: '智慧工地', en: 'SMART CONSTRUCTION',
      desc: '数字孪生驱动施工现场全景可视，集成远程即时指挥、危大监测与绿色双碳管控。',
      tags: ['数字孪生', '远程指挥', '八大监管模块'],
      img: '/images/biz-c4d-06.jpg', href: '/business.html#biz-matrix', tone: 'blue'
    },
    {
      num: '07', group: '重点行业赋能', title: '智慧养殖场', en: 'SMART RANCH',
      desc: '「1+8+1+1」智慧养鹿与规模牧场管理体系，贯通定位盘点、健康预警与智能环控。',
      tags: ['100% 建档定位', '健康预警', '智能环控'],
      img: '/images/biz-c4d-07.jpg', href: '/business.html#biz-matrix', tone: 'green'
    },
    {
      num: '08', group: '重点行业赋能', title: '新能源光储充检', en: 'SOLAR · ESS · EV',
      desc: '融合光伏、储能电站数字孪生、充电运营与电池安全检测，智能削峰填谷降本增效。',
      tags: ['光储充检一体', '储能孪生', '降本 15%–20%'],
      img: '/images/biz-c4d-08.jpg', href: '/business.html#biz-matrix', tone: 'green'
    },
    {
      num: '09', group: '重点行业赋能', title: '数智化升级转型赋能', en: 'DIGITAL TRANSFORMATION',
      desc: '服务国网、中核、地铁、华润等央国企，提供系统集成、电力配套与 7×24 三级运维。',
      tags: ['央国企交付', '电力物资配套', '7×24 三级运维'],
      img: '/images/biz-c4d-09.jpg', href: '/business.html#biz-matrix', tone: 'blue'
    }
  ]

  const items = [...shell.querySelectorAll('.bg-item')]
  const stage = document.getElementById('bgStage')
  const imgEl = document.getElementById('bgStageImg')
  const bodyEl = document.getElementById('bgStageBody')
  const titleEl = document.getElementById('bgStageTitle')
  const enEl = document.getElementById('bgStageEn')
  const descEl = document.getElementById('bgStageDesc')
  const tagsEl = document.getElementById('bgStageTags')

  if (!items.length || !stage) return

  // 预加载 9 张 C4D 轻量化图
  setTimeout(() => {
    BIZ_GUIDE_DATA.slice(1).forEach((d) => { const im = new Image(); im.src = d.img })
  }, 450)

  let cur = 0
  let swapTimer = null

  const applyBiz = (idx, animate = true) => {
    const nextIdx = (idx + BIZ_GUIDE_DATA.length) % BIZ_GUIDE_DATA.length
    const changed = nextIdx !== cur
    cur = nextIdx
    const d = BIZ_GUIDE_DATA[cur]

    items.forEach((el, k) => el.classList.toggle('is-active', k === cur))
    stage.classList.toggle('is-green', d.tone === 'green')

    const commit = () => {
      stage.setAttribute('href', d.href)
      if (imgEl) { imgEl.src = d.img; imgEl.alt = `${d.title} 3D 展示` }
      if (titleEl) titleEl.textContent = d.title
      if (enEl) enEl.textContent = d.en
      if (descEl) descEl.textContent = d.desc
      if (tagsEl) tagsEl.innerHTML = d.tags.map((t) => `<span>${esc(t)}</span>`).join('')
    }

    if (!animate || !changed) {
      commit()
      return
    }

    clearTimeout(swapTimer)
    imgEl?.classList.add('is-swapping')
    bodyEl?.classList.add('is-swapping')
    swapTimer = setTimeout(() => {
      commit()
      requestAnimationFrame(() => {
        imgEl?.classList.remove('is-swapping')
        bodyEl?.classList.remove('is-swapping')
      })
    }, 110)
  }

  // 仅手动悬停/聚焦预览，不自动轮播；点击直接跳转至业务概览页
  const isTouchLike = () => matchMedia('(hover: none)').matches
  items.forEach((el, i) => {
    el.addEventListener('mouseenter', () => applyBiz(i, true))
    el.addEventListener('focus', () => applyBiz(i, true))
    el.addEventListener('click', (e) => {
      if (isTouchLike() && i !== cur) {
        e.preventDefault()
        applyBiz(i, true)
      }
    })
  })
})()

/* =========================================================
   模块 03：智慧造船厂安全管控“一张图”（支持后台 CMS 动态修改）
   ========================================================= */
let platformSteps = DEFAULT_PLATFORM_STEPS.map((s) => ({ ...s }))
let activeStepIdx = 0
let applyPlatformStepNow = null

const gifEl = document.getElementById('twinGif')
if (gifEl) {
  const hub = document.getElementById('platformHub')
  const btns = [...document.querySelectorAll('#fsNav button')]
  const infoEl = document.getElementById('shInfo')
  const tagEl = document.getElementById('shTag')
  const screenTitleEl = document.getElementById('shScreenTitle')
  const titleEl = document.getElementById('noteTitle')
  const descEl = document.getElementById('noteDesc')
  const pointsEl = document.getElementById('shPoints')
  const metricsEl = document.getElementById('shMetrics')
  const flowEl = document.getElementById('shFlow')
  const hudEl = document.getElementById('shHud')
  const fsBtn = document.getElementById('twinFsBtn')

  setTimeout(() => {
    platformSteps.slice(1).forEach((s) => { const im = new Image(); im.src = s.src })
  }, 600)

  const syncStepTabs = () => {
    btns.forEach((b, k) => {
      const s = platformSteps[k]
      if (!s) return
      const bEl = b.querySelector('.sh-lbl b')
      const smEl = b.querySelector('.sh-lbl small')
      if (bEl && s.label) bEl.textContent = s.label
      if (smEl && s.tabSub) smEl.textContent = s.tabSub
    })
  }

  let firstRender = true
  const applyStep = (i, instant = false) => {
    activeStepIdx = i
    const s = platformSteps[i]
    if (!s) return

    const render = () => {
      btns.forEach((b, k) => b.setAttribute('aria-selected', String(k === i)))
      if (isSafeMediaUrl(s.src)) gifEl.src = s.src
      tagEl.textContent = s.tag || ''
      screenTitleEl.textContent = s.screenTitle || ''
      titleEl.textContent = s.title || ''
      descEl.textContent = s.desc || ''
      pointsEl.innerHTML = (s.points || [])
        .map(([k, v]) => `<li><span><b>${esc(k)}</b>${esc(v)}</span></li>`)
        .join('')
      metricsEl.innerHTML = (s.metrics || [])
        .map(([v, l]) => `<div><b>${esc(v)}</b><span>${esc(l)}</span></div>`)
        .join('')
      flowEl.innerHTML = (s.flow || [])
        .map((txt, idx) => `<div><em>0${idx + 1}</em><span>${esc(txt)}</span></div>`)
        .join('<i class="sh-flow-ar"></i>')
      if (hudEl && s.hud) {
        const beaconsHtml = (s.hud.beacons || [])
          .map((b) => `<span class="sh-beacon is-${esc(b.tone)}" style="left:${esc(b.x)};top:${esc(b.y)}"></span>`)
          .join('')
        const chipsHtml = (s.hud.chips || [])
          .map((c) => `<div class="sh-hud-chip pos-${esc(c.pos)} is-${esc(c.tone)}"><i></i><div><small>${esc(c.k)}</small><b>${esc(c.v)}</b></div></div>`)
          .join('')
        hudEl.innerHTML = beaconsHtml + chipsHtml
      }
    }

    if (firstRender || instant) {
      firstRender = false
      render()
      return
    }

    infoEl.classList.add('is-fading')
    gifEl.classList.add('is-fading')
    hudEl?.classList.add('is-fading')
    setTimeout(() => {
      render()
      requestAnimationFrame(() => {
        infoEl.classList.remove('is-fading')
        gifEl.classList.remove('is-fading')
        hudEl?.classList.remove('is-fading')
      })
    }, 150)
  }

  applyPlatformStepNow = () => {
    syncStepTabs()
    applyStep(activeStepIdx, true)
  }

  const showcase = createAutoShowcase({
    container: hub,
    buttons: btns,
    duration: 7500,
    pauseOnClick: false,
    onSelect: (i) => applyStep(i, false)
  })

  const openFs = () => {
    openDemoLightbox(platformSteps, showcase.getIndex(), (syncedIdx) => {
      showcase.select(syncedIdx, { pause: false })
    })
  }

  fsBtn?.addEventListener('click', openFs)
  gifEl.style.cursor = 'zoom-in'
  gifEl.addEventListener('click', openFs)
}

/* =========================================================
   模块 08：首页底部在线留言预约表单（直连 /api/appointments）
   ========================================================= */
const hCard = document.getElementById('homeFormCard')
const hForm = document.getElementById('homeContactForm')
const hErr = document.getElementById('homeFormErr')
const hOk = document.getElementById('homeOkSummary')

hForm?.addEventListener('submit', async (e) => {
  e.preventDefault()
  hErr.textContent = ''
  const fd = new FormData(hForm)
  const name = (fd.get('name') || '').trim()
  const phone = (fd.get('phone') || '').trim()
  const company = (fd.get('company') || '').trim()
  const type = (fd.get('type') || '').trim()
  const note = (fd.get('note') || '').trim()

  if (!name) { hErr.textContent = '请填写您的姓名。'; return }
  if (!/^1\d{10}$/.test(phone.replace(/[-\s]/g, '')) && phone.length < 7) {
    hErr.textContent = '请填写正确的联系电话。'; return
  }
  if (!company) { hErr.textContent = '请填写您的单位或公司名称。'; return }

  const btn = hForm.querySelector('button[type="submit"]')
  const old = btn?.textContent || ''
  if (btn) { btn.disabled = true; btn.textContent = '正在提交…' }
  try {
    const res = await fetch('/api/appointments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name, phone, company, role: '',
        type: '首页在线留言',
        interests: [type || '智慧船厂安全管控平台'],
        note
      })
    })
    const data = await res.json().catch(() => ({}))
    if (!res.ok) throw new Error(data.error || '提交失败，请直接致电 139-6090-8352')
    hOk.textContent = `${name} 您好！您的咨询（${company} · ${type}）已登记，专属顾问将在 2 小时内联系 ${phone}。`
    hCard?.classList.add('is-done')
  } catch (err) {
    hErr.textContent = err.message || '网络异常，请直接致电 139-6090-8352'
  } finally {
    if (btn) { btn.disabled = false; btn.textContent = old }
  }
})

document.getElementById('homeResetBtn')?.addEventListener('click', () => {
  hForm?.reset()
  hCard?.classList.remove('is-done')
})

/* 接收 CMS 最新动态集合并热更新一张图 & 年度新闻预览 */
onCmsReady((cms) => {
  const col = cms?.collections || {}
  if (Array.isArray(col.platformSteps) && col.platformSteps.length) {
    platformSteps = DEFAULT_PLATFORM_STEPS.map((def, i) => {
      const ov = col.platformSteps[i]
      return ov && typeof ov === 'object' ? { ...def, ...ov, hud: def.hud } : def
    })
    applyPlatformStepNow?.()
  }
  const newsBox = document.getElementById('homeNewsList')
  if (newsBox && Array.isArray(col.news) && col.news.length) {
    const items = col.news.slice(0, 5)
    newsBox.innerHTML = items.map((n) => `
      <a class="news-row" href="/news.html">
        <time>${esc(n.date || '')}</time>
        <span class="chip${n.cat === 'company' ? ' green' : ''}">${esc(n.catLabel || '动态')}</span>
        <div><h3>${esc(n.title || '')}</h3><p>${esc(n.summary || '')}</p></div>
        <span class="ar"><svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 8h10M9 4l4 4-4 4"/></svg></span>
      </a>
    `).join('')
  }
})
