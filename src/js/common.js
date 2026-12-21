import { initCmsRuntime } from './cms/runtime.js'

const $ = (s, r = document) => r.querySelector(s)
const $$ = (s, r = document) => [...r.querySelectorAll(s)]

function initHeader() {
  const header = $('#siteHeader')
  const toTop = $('.to-top')
  const onScroll = () => {
    const y = scrollY
    header?.classList.toggle('is-scrolled', y > 16)
    toTop?.classList.toggle('is-show', y > 480)
  }
  addEventListener('scroll', onScroll, { passive: true })
  onScroll()

  const page = document.body.dataset.page
  $$('[data-nav]').forEach((a) => a.classList.toggle('is-active', a.dataset.nav === page))

  $('.menu-toggle')?.addEventListener('click', () => {
    document.body.classList.toggle('menu-open')
  })
  $$('.mobile-menu a').forEach((a) =>
    a.addEventListener('click', () => document.body.classList.remove('menu-open'))
  )
}

function initReveals() {
  const els = $$('[data-reveal]')
  if (!('IntersectionObserver' in window) || !els.length) return

  // 仅对初始视口下方的元素做滚动显现，首屏元素绝不先隐后显，彻底杜绝切换闪烁
  const belowFold = []
  const thresholdY = window.innerHeight * 0.96
  els.forEach((el) => {
    if (el.getBoundingClientRect().top > thresholdY) {
      el.classList.add('reveal-wait')
      belowFold.push(el)
    }
  })

  if (!belowFold.length) return

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.remove('reveal-wait')
          e.target.classList.add('is-in')
          io.unobserve(e.target)
        }
      })
    },
    { threshold: 0.05, rootMargin: '0px 0px -24px 0px' }
  )
  belowFold.forEach((e) => io.observe(e))
}

function initCounters() {
  const els = $$('[data-count]')
  if (!els.length) return
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        const el = entry.target
        io.unobserve(el)
        const target = parseFloat(el.dataset.count)
        const dec = (el.dataset.count.split('.')[1] || '').length
        const sup = el.querySelector('sup')?.outerHTML || ''
        const start = performance.now()
        const dur = 1100
        const step = (now) => {
          const p = Math.min((now - start) / dur, 1)
          const eased = 1 - Math.pow(1 - p, 3)
          el.innerHTML = (target * eased).toFixed(dec) + sup
          if (p < 1) requestAnimationFrame(step)
        }
        requestAnimationFrame(step)
      })
    },
    { threshold: 0.3 }
  )
  els.forEach((el) => io.observe(el))
}

function initFaq() {
  $$('.faq-item').forEach((it) => {
    it.querySelector('.faq-q')?.addEventListener('click', () => {
      const open = !it.classList.contains('is-open')
      $$('.faq-item.is-open').forEach((o) => { if (o !== it) o.classList.remove('is-open') })
      it.classList.toggle('is-open', open)
    })
  })
}

export function initCommon() {
  document.documentElement.classList.remove('no-js')
  initHeader()
  initReveals()
  initCounters()
  initFaq()
  initCmsRuntime()
}
