import { initCmsRuntime } from './cms/runtime.js'

const $ = (s, r = document) => r.querySelector(s)
const $$ = (s, r = document) => [...r.querySelectorAll(s)]

function initHeader() {
  const header = $('#siteHeader')
  const toTop = $('.to-top')
  const onScroll = () => {
    const y = scrollY
    header?.classList.toggle('is-scrolled', y > 16)
    toTop?.classList.toggle('is-show', y > 420)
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

function initQuickConsult() {
  const modal = $('#quickConsultModal')
  if (!modal) return
  const closeBtn = $('#qcClose')
  const wrap = $('#qcFormWrap')
  const form = $('#qcForm')
  const errEl = $('#qcErr')
  const doneMsg = $('#qcDoneMsg')
  const resetBtn = $('#qcReset')
  const topicSel = $('#qcTopic')

  const open = (presetTopic) => {
    if (presetTopic && topicSel) {
      const match = [...topicSel.options].find((o) => o.value.includes(presetTopic))
      if (match) topicSel.value = match.value
    }
    modal.classList.add('is-open')
    modal.setAttribute('aria-hidden', 'false')
    document.body.style.overflow = 'hidden'
  }
  const close = () => {
    modal.classList.remove('is-open')
    modal.setAttribute('aria-hidden', 'true')
    document.body.style.overflow = ''
  }

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open-consult]')
    if (!trigger) return
    e.preventDefault()
    open(trigger.dataset.consultTopic || '')
  })

  closeBtn?.addEventListener('click', close)
  modal.addEventListener('click', (e) => { if (e.target === modal) close() })
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) close()
  })

  form?.addEventListener('submit', async (e) => {
    e.preventDefault()
    errEl.textContent = ''
    const fd = new FormData(form)
    const name = (fd.get('name') || '').trim()
    const phone = (fd.get('phone') || '').trim()
    const company = (fd.get('company') || '').trim()
    const topic = (fd.get('topic') || '').trim()
    const note = (fd.get('note') || '').trim()

    if (!name) { errEl.textContent = '请填写您的姓名。'; return }
    if (!/^1\d{10}$/.test(phone.replace(/[-\s]/g, '')) && phone.length < 7) {
      errEl.textContent = '请填写正确的联系电话。'; return
    }
    if (!company) { errEl.textContent = '请填写您的单位或公司名称。'; return }

    const btn = form.querySelector('button[type="submit"]')
    const oldText = btn?.textContent || ''
    if (btn) { btn.disabled = true; btn.textContent = '正在提交…' }

    try {
      const res = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          phone,
          company,
          role: '',
          type: '官网快捷咨询',
          interests: topic ? [topic] : ['智慧船厂安全管控平台'],
          note: note || `来源页面：${document.title}`
        })
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data.error || '提交失败，请稍后重试或直接拨打 139-6090-8352')
      doneMsg.textContent = `${name} 您好！您的需求（${company} · ${topic}）已登记，专属顾问将在 2 小时内联系 ${phone}。`
      wrap?.classList.add('is-done')
    } catch (err) {
      errEl.textContent = err.message || '网络异常，请直接致电 139-6090-8352'
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = oldText }
    }
  })

  resetBtn?.addEventListener('click', () => {
    form?.reset()
    wrap?.classList.remove('is-done')
  })
}

export function initCommon() {
  document.documentElement.classList.remove('no-js')
  initHeader()
  initReveals()
  initCounters()
  initFaq()
  initQuickConsult()
  initCmsRuntime()
}
