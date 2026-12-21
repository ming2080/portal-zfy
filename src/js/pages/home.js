import { initCommon } from '../common.js'
import { createAutoShowcase, openDemoLightbox } from '../demo-stage.js'
import { DEFAULT_HERO_SLIDES, DEFAULT_PLATFORM_STEPS } from '../cms/defaults.js'
import { onCmsReady, isSafeMediaUrl, isSafeHref } from '../cms/runtime.js'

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
   首页 Hero 四大核心竞争力专项轮播（支持后台 CMS 动态修改）
   ========================================================= */
let heroSlides = DEFAULT_HERO_SLIDES.map((s) => ({ ...s, highlights: [...s.highlights] }))
let activeHeroIdx = 0

const heroEl = document.getElementById('heroCarousel')
let applyHeroSlideNow = null
let heroVisualSlides = []

if (heroEl) {
  const dotBtns = [...document.querySelectorAll('#hcDots .hd-pill')]
  heroVisualSlides = [...heroEl.querySelectorAll('.hs-slide')]
  const copyEl = document.getElementById('hcCopy')
  const badgeTagEl = document.getElementById('hcBadgeTag')
  const badgeSubEl = document.getElementById('hcBadgeSub')
  const titleEl = document.getElementById('hcTitle')
  const subEl = document.getElementById('hcSub')
  const hlEl = document.getElementById('hcHighlights')
  const primaryBtn = document.getElementById('hcPrimaryBtn')
  const secondaryBtn = document.getElementById('hcSecondaryBtn')

  let heroFirst = true
  let fadeTimer = 0

  const writeHeroCopy = (s) => {
    if (badgeTagEl) badgeTagEl.textContent = s.badgeTag || ''
    if (badgeSubEl) badgeSubEl.textContent = s.badgeSub || ''
    if (titleEl) {
      titleEl.innerHTML = `${esc(s.titleLine1 || '')}<br/><span class="text-grad">${esc(s.titleLine2 || '')}</span>`
    }
    if (subEl) subEl.textContent = s.sub || ''
    if (hlEl) {
      const list = Array.isArray(s.highlights) ? s.highlights : []
      hlEl.innerHTML = list.map((t) => `<span><i></i>${esc(t)}</span>`).join('')
    }
    if (primaryBtn) {
      const span = primaryBtn.querySelector('span')
      if (span) span.textContent = s.primaryText || '了解更多'
      if (isSafeHref(s.primaryHref)) primaryBtn.setAttribute('href', s.primaryHref)
    }
    if (secondaryBtn) {
      secondaryBtn.textContent = s.secondaryText || '预约演示'
      if (isSafeHref(s.secondaryHref)) secondaryBtn.setAttribute('href', s.secondaryHref)
    }
  }

  const syncHeroImagesAndDots = () => {
    heroVisualSlides.forEach((sl, idx) => {
      const s = heroSlides[idx]
      const img = sl.querySelector('.stage-bg img')
      if (s && img && isSafeMediaUrl(s.img)) {
        img.setAttribute('src', s.img)
      }
    })
    dotBtns.forEach((btn, idx) => {
      const s = heroSlides[idx]
      if (s && s.titleLine1) {
        const lbl = `0${idx + 1} ${s.titleLine1}`
        btn.setAttribute('aria-label', lbl)
        btn.setAttribute('title', lbl)
      }
    })
  }

  const renderHeroSlide = (i, instant = false) => {
    activeHeroIdx = i
    const s = heroSlides[i]
    if (!s) return

    heroVisualSlides.forEach((sl, k) => {
      const active = k === i
      sl.classList.toggle('is-active', active)
      sl.setAttribute('aria-hidden', String(!active))
    })

    if (heroFirst || instant) {
      heroFirst = false
      writeHeroCopy(s)
      return
    }

    clearTimeout(fadeTimer)
    copyEl?.classList.add('is-switching')
    fadeTimer = setTimeout(() => {
      writeHeroCopy(s)
      requestAnimationFrame(() => copyEl?.classList.remove('is-switching'))
    }, 150)
  }

  applyHeroSlideNow = () => {
    syncHeroImagesAndDots()
    renderHeroSlide(activeHeroIdx, true)
  }

  createAutoShowcase({
    container: heroEl,
    buttons: dotBtns,
    duration: 7200,
    pauseOnClick: false,
    onSelect: (i) => renderHeroSlide(i, false)
  })
}

/* =========================================================
   板块一：智慧造船厂安全管控“一张图”（支持后台 CMS 动态修改）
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

/* 接收 CMS 最新动态集合并热更新 Hero 轮播与一张图 */
onCmsReady((cms) => {
  const col = cms?.collections || {}
  if (Array.isArray(col.heroSlides) && col.heroSlides.length) {
    heroSlides = DEFAULT_HERO_SLIDES.map((def, i) => {
      const ov = col.heroSlides[i]
      return ov && typeof ov === 'object' ? { ...def, ...ov } : def
    })
    applyHeroSlideNow?.()
  }
  if (Array.isArray(col.platformSteps) && col.platformSteps.length) {
    platformSteps = DEFAULT_PLATFORM_STEPS.map((def, i) => {
      const ov = col.platformSteps[i]
      return ov && typeof ov === 'object' ? { ...def, ...ov, hud: def.hud } : def
    })
    applyPlatformStepNow?.()
  }
})
