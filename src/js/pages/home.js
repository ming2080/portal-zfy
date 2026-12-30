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
   首页 8 模块快捷导览条滚动高亮
   ========================================================= */
const quickLinks = [...document.querySelectorAll('#homeQuickNav .hqn-links a')]
if (quickLinks.length) {
  const secs = quickLinks.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean)
  const syncQuick = () => {
    const y = scrollY + 180
    let active = secs[0]?.id
    secs.forEach((s) => { if (s.offsetTop <= y) active = s.id })
    quickLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === `#${active}`))
  }
  addEventListener('scroll', syncQuick, { passive: true })
  syncQuick()
}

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
    const items = col.news.slice(0, 4)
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
