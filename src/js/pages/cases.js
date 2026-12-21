import { initCommon } from '../common.js'
import { DEFAULT_CASES } from '../cms/defaults.js'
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

let caseList = DEFAULT_CASES.map((c) => ({ ...c }))
let currentCat = 'all'

const filterEl = document.getElementById('caseFilter')
const gridEl = document.getElementById('caseGrid')
const modal = document.getElementById('caseModal')

function applyCategoryFilter() {
  const cards = [...document.querySelectorAll('[data-case]')]
  cards.forEach((c) => {
    c.style.display = currentCat === 'all' || c.dataset.cat === currentCat ? '' : 'none'
  })
}

function updateFilterCounts() {
  if (!filterEl) return
  const counts = {
    all: caseList.length,
    shipyard: caseList.filter((c) => c.cat === 'shipyard').length,
    gov: caseList.filter((c) => c.cat === 'gov').length,
    industry: caseList.filter((c) => c.cat === 'industry').length
  }
  const labels = {
    all: '全部案例',
    shipyard: '智慧造船厂',
    gov: '智慧水利 / 校园 / 能源',
    industry: '工地 / 化工 / 牧场'
  }
  filterEl.querySelectorAll('button[data-cat]').forEach((btn) => {
    const cat = btn.dataset.cat
    if (labels[cat]) btn.textContent = `${labels[cat]} (${counts[cat] ?? 0})`
  })
}

function renderDynamicCases(items) {
  if (!gridEl || !Array.isArray(items) || !items.length) return
  caseList = items

  // 更新或渲染旗舰大案例（取第一个 featured，若无则取第一条）
  const feat = items.find((x) => x.featured) || items[0]
  const rest = items.filter((x) => x.id !== feat.id)

  const featEl = document.querySelector('article.case-feature[data-case]')
  if (featEl && feat) {
    featEl.dataset.cat = feat.cat || 'shipyard'
    featEl.dataset.case = feat.id
    const imgSrc = isSafeMediaUrl(feat.img) ? feat.img : '/images/hero-shipyard-day.jpg'
    const chipsHtml = (feat.tags || [feat.tag || '核心标杆'])
      .slice(0, 2)
      .map((t, idx) => `<span class="chip${idx === 1 ? ' green' : ''}">${esc(t)}</span>`)
      .join('')
    const metaHtml = (feat.metrics || [])
      .slice(0, 3)
      .map(([v, l], idx) => `<div><b${idx === 2 ? ' style="color:var(--green)"' : ''}>${esc(v)}</b><span>${esc(l)}</span></div>`)
      .join('')
    featEl.innerHTML = `
      <div class="thumb"><img src="${esc(imgSrc)}" alt="${esc(feat.title)}" /></div>
      <div class="body">
        <div class="chips">${chipsHtml}</div>
        <h3>${esc(feat.title)}</h3>
        <p style="color:var(--text-2);font-size:14.5px">${esc(feat.summary || feat.desc || '')}</p>
        <div class="meta">${metaHtml}</div>
      </div>
    `
  }

  gridEl.innerHTML = rest
    .map((c) => {
      const imgSrc = isSafeMediaUrl(c.img) ? c.img : '/images/hero-shipyard-day.jpg'
      const metaHtml = (c.metrics || [])
        .slice(0, 3)
        .map(([v, l]) => `<div><b>${esc(v)}</b><span>${esc(l)}</span></div>`)
        .join('')
      return `
        <article class="card card-hover case-card" data-cat="${esc(c.cat || 'shipyard')}" data-case="${esc(c.id)}" style="cursor:pointer">
          <div class="thumb"><span class="chip tag">${esc(c.tag || (c.tags && c.tags[0]) || '标杆案例')}</span><img src="${esc(imgSrc)}" alt="${esc(c.title)}" loading="lazy" /></div>
          <div class="body">
            <h3>${esc(c.title)}</h3>
            <p>${esc(c.summary || c.desc || '')}</p>
            <div class="meta">${metaHtml}</div>
          </div>
        </article>
      `
    })
    .join('')

  updateFilterCounts()
  applyCategoryFilter()
}

filterEl?.addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-cat]')
  if (!btn) return
  currentCat = btn.dataset.cat
  filterEl.querySelectorAll('button').forEach((b) => b.classList.toggle('is-active', b === btn))
  applyCategoryFilter()
})

const openCase = (id) => {
  const d = caseList.find((x) => x.id === id)
  if (!d || !modal) return
  document.getElementById('cdImg').src = isSafeMediaUrl(d.img) ? d.img : '/images/hero-shipyard-day.jpg'
  document.getElementById('cdTitle').textContent = d.title || ''
  document.getElementById('cdDesc').textContent = d.desc || d.summary || ''
  document.getElementById('cdTags').innerHTML = (d.tags || []).map((t) => `<span class="chip">${esc(t)}</span>`).join('')
  document.getElementById('cdMetrics').innerHTML = (d.metrics || []).map(([v, l]) => `<div><b>${esc(v)}</b><span>${esc(l)}</span></div>`).join('')
  document.getElementById('cdPains').innerHTML = (d.pains || []).map((p) => `<li>${esc(p)}</li>`).join('')
  document.getElementById('cdSols').innerHTML = (d.sols || []).map((s) => `<li>${esc(s)}</li>`).join('')
  modal.classList.add('is-open')
  modal.setAttribute('aria-hidden', 'false')
}

const closeCase = () => {
  if (!modal) return
  modal.classList.remove('is-open')
  modal.setAttribute('aria-hidden', 'true')
}

document.addEventListener('click', (e) => {
  const card = e.target.closest('[data-case]')
  if (card) openCase(card.dataset.case)
})
document.getElementById('cdClose')?.addEventListener('click', closeCase)
modal?.addEventListener('click', (e) => { if (e.target === modal) closeCase() })
addEventListener('keydown', (e) => { if (e.key === 'Escape') closeCase() })

onCmsReady((cms) => {
  const list = cms?.collections?.cases
  if (Array.isArray(list) && list.length) {
    renderDynamicCases(list)
  }
})
