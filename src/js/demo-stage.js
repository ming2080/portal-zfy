/**
 * 通用「一张图」交互增强模块：
 * 1. 左侧标签自动轮播 + 底部细微进度条（悬停容器或手动点击即暂停，支持一键恢复）
 * 2. 右侧视觉/动图一键全屏放大演示灯箱（支持 ←/→ 切换场景、ESC 退出、原生全屏投屏）
 */

let lightboxEl = null
let activeItems = []
let activeIndex = 0
let onModalSelect = null

function ensureLightbox() {
  if (lightboxEl) return lightboxEl
  const el = document.createElement('div')
  el.className = 'demo-lightbox'
  el.setAttribute('role', 'dialog')
  el.setAttribute('aria-modal', 'true')
  el.setAttribute('aria-label', '场景全屏演示')
  el.innerHTML = `
    <div class="dlb-shell">
      <div class="dlb-top">
        <div class="dlb-title-group">
          <span class="dlb-badge" id="dlbBadge">01 / 05</span>
          <div>
            <h3 id="dlbTitle"></h3>
            <p id="dlbDesc"></p>
          </div>
        </div>
        <div class="dlb-actions">
          <button type="button" class="dlb-btn" id="dlbNativeFs" title="浏览器全屏投屏">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/></svg>
            <span>投屏全屏</span>
          </button>
          <button type="button" class="dlb-close" id="dlbClose" aria-label="关闭全屏查看">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M18 6 6 18M6 6l12 12"/></svg>
          </button>
        </div>
      </div>

      <div class="dlb-stage">
        <button type="button" class="dlb-arrow prev" id="dlbPrev" aria-label="上一个场景">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <div class="dlb-media" id="dlbMedia">
          <img id="dlbImg" src="" alt="" />
        </div>
        <button type="button" class="dlb-arrow next" id="dlbNext" aria-label="下一个场景">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m9 18 6-6-6-6"/></svg>
        </button>
      </div>

      <div class="dlb-tabs" id="dlbTabs"></div>
    </div>
  `
  document.body.appendChild(el)

  const close = () => {
    if (document.fullscreenElement) {
      document.exitFullscreen?.().catch(() => {})
    }
    el.classList.remove('is-open')
    document.body.style.overflow = ''
  }

  const renderSlide = (i) => {
    if (!activeItems.length) return
    activeIndex = (i + activeItems.length) % activeItems.length
    const item = activeItems[activeIndex]
    const img = el.querySelector('#dlbImg')
    const media = el.querySelector('#dlbMedia')
    el.querySelector('#dlbBadge').textContent = `${String(activeIndex + 1).padStart(2, '0')} / ${String(activeItems.length).padStart(2, '0')}`
    el.querySelector('#dlbTitle').textContent = item.title
    el.querySelector('#dlbDesc').textContent = item.desc || ''
    img.src = item.src
    img.alt = item.title
    media.classList.toggle('is-light-bg', Boolean(item.lightBg))
    el.querySelectorAll('#dlbTabs button').forEach((b, k) => b.classList.toggle('is-active', k === activeIndex))
    onModalSelect?.(activeIndex)
  }

  el.querySelector('#dlbClose').addEventListener('click', close)
  el.addEventListener('click', (e) => { if (e.target === el) close() })
  el.querySelector('#dlbPrev').addEventListener('click', () => renderSlide(activeIndex - 1))
  el.querySelector('#dlbNext').addEventListener('click', () => renderSlide(activeIndex + 1))

  el.querySelector('#dlbNativeFs').addEventListener('click', () => {
    const shell = el.querySelector('.dlb-shell')
    if (!document.fullscreenElement) {
      shell.requestFullscreen?.().catch(() => {})
    } else {
      document.exitFullscreen?.().catch(() => {})
    }
  })

  document.addEventListener('keydown', (e) => {
    if (!el.classList.contains('is-open')) return
    if (e.key === 'Escape') close()
    else if (e.key === 'ArrowLeft') renderSlide(activeIndex - 1)
    else if (e.key === 'ArrowRight') renderSlide(activeIndex + 1)
  })

  el._open = (items, startIdx, syncCb) => {
    activeItems = items
    onModalSelect = syncCb
    const tabsWrap = el.querySelector('#dlbTabs')
    tabsWrap.innerHTML = items
      .map((it, k) => `<button type="button" data-k="${k}"><span>${String(k + 1).padStart(2, '0')}</span>${it.label || it.title}</button>`)
      .join('')
    tabsWrap.querySelectorAll('button').forEach((b) => {
      b.addEventListener('click', () => renderSlide(Number(b.dataset.k)))
    })
    renderSlide(startIdx)
    el.classList.add('is-open')
    document.body.style.overflow = 'hidden'
  }

  lightboxEl = el
  return el
}

export function openDemoLightbox(items, startIdx = 0, syncCb = null) {
  const lb = ensureLightbox()
  lb._open(items, startIdx, syncCb)
}

/**
 * 为 5 场景切换器挂载：
 * - 自动轮播 + 底部细微进度条（纯 rAF 精准驱动，悬停平滑暂停，离开继续，手动点击锁定暂停）
 * - 可选的播放/暂停状态徽章同步
 */
export function createAutoShowcase({
  container,
  buttons,
  duration = 7500,
  onSelect,
  statusBtn = null,
  pauseOnClick = true
}) {
  let idx = 0
  let elapsed = 0
  let lastTs = 0
  let hovering = false
  let manualPaused = false
  let inView = true
  let rafId = 0

  // 为每个按钮挂载细微进度条 DOM
  buttons.forEach((btn) => {
    if (!btn.querySelector('.tab-prog')) {
      const bar = document.createElement('i')
      bar.className = 'tab-prog'
      bar.setAttribute('aria-hidden', 'true')
      btn.appendChild(bar)
    }
  })

  const syncStatusUI = () => {
    if (!statusBtn) return
    const paused = manualPaused || hovering
    statusBtn.classList.toggle('is-paused', manualPaused)
    statusBtn.setAttribute('aria-pressed', String(!manualPaused))
    if (statusBtn.dataset.iconOnly === 'true') {
      statusBtn.setAttribute('title', manualPaused ? '继续自动轮播' : '暂停自动轮播')
      statusBtn.setAttribute('aria-label', manualPaused ? '继续自动轮播' : '暂停自动轮播')
      statusBtn.innerHTML = manualPaused
        ? '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>'
        : '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h4v14H6zm8 0h4v14h-4z"/></svg>'
      return
    }
    statusBtn.innerHTML = manualPaused
      ? '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg><span>已暂停 · 点击轮播</span>'
      : paused
        ? '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h4v14H6zm8 0h4v14h-4z"/></svg><span>悬停暂停</span>'
        : '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h4v14H6zm8 0h4v14h-4z"/></svg><span>自动轮播</span>'
  }

  const updateBars = () => {
    const pct = Math.min(1, elapsed / duration)
    buttons.forEach((btn, k) => {
      const bar = btn.querySelector('.tab-prog')
      if (!bar) return
      bar.style.transform = k === idx ? `scaleX(${pct.toFixed(4)})` : 'scaleX(0)'
    })
  }

  const select = (nextIdx, { pause = false } = {}) => {
    idx = (nextIdx + buttons.length) % buttons.length
    elapsed = 0
    if (pause) manualPaused = true
    buttons.forEach((b, k) => {
      b.classList.toggle('is-active', k === idx)
      b.setAttribute('aria-selected', String(k === idx))
    })
    onSelect(idx)
    updateBars()
    syncStatusUI()
  }

  buttons.forEach((btn, i) => {
    btn.addEventListener('click', () => select(i, { pause: pauseOnClick }))
  })

  if (container) {
    container.addEventListener('mouseenter', () => { hovering = true; syncStatusUI() })
    container.addEventListener('mouseleave', () => { hovering = false; lastTs = performance.now(); syncStatusUI() })
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([e]) => {
        inView = e.isIntersecting
        if (inView) lastTs = performance.now()
      }, { threshold: 0.15 }).observe(container)
    }
  }

  statusBtn?.addEventListener('click', () => {
    manualPaused = !manualPaused
    lastTs = performance.now()
    syncStatusUI()
  })

  const tick = (now) => {
    rafId = requestAnimationFrame(tick)
    if (!lastTs) { lastTs = now; return }
    const dt = Math.min(now - lastTs, 120)
    lastTs = now
    const lightboxOpen = Boolean(lightboxEl?.classList.contains('is-open'))
    if (manualPaused || hovering || !inView || document.hidden || lightboxOpen) return
    elapsed += dt
    if (elapsed >= duration) {
      select(idx + 1, { pause: false })
    } else {
      updateBars()
    }
  }

  select(0, { pause: false })
  rafId = requestAnimationFrame(tick)

  return {
    getIndex: () => idx,
    select,
    pause: () => { manualPaused = true; syncStatusUI() },
    destroy: () => cancelAnimationFrame(rafId)
  }
}
