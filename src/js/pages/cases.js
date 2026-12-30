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
  const cards = [...document.querySelectorAll('#caseGrid [data-case]')]
  cards.forEach((c) => {
    c.style.display = currentCat === 'all' || c.dataset.cat === currentCat ? '' : 'none'
  })
}

function updateFilterCounts() {
  if (!filterEl) return
  const counts = {
    all: caseList.length,
    shipyard: caseList.filter((c) => c.cat === 'shipyard').length,
    farm: caseList.filter((c) => c.cat === 'farm').length,
    construction: caseList.filter((c) => c.cat === 'construction').length,
    gov: caseList.filter((c) => c.cat === 'gov').length
  }
  const labels = {
    all: '全部案例',
    shipyard: '智慧船厂',
    farm: '智慧养殖场',
    construction: '智慧工地',
    gov: '孪生水利 / 校园 / 能源'
  }
  filterEl.querySelectorAll('button[data-cat]').forEach((btn) => {
    const cat = btn.dataset.cat
    if (labels[cat]) btn.textContent = `${labels[cat]} (${counts[cat] ?? 0})`
  })
}

function renderDynamicCases(items) {
  if (!gridEl || !Array.isArray(items) || !items.length) return
  caseList = items

  // 双旗舰优先：取前两条 featured（若不足两条则按顺序补齐）
  const feats = items.filter((x) => x.featured).slice(0, 2)
  const featIds = new Set(feats.map((x) => x.id))
  const rest = items.filter((x) => !featIds.has(x.id))

  const flagshipCards = [...document.querySelectorAll('.flagship-cases .fc-card')]
  flagshipCards.forEach((el, idx) => {
    const feat = feats[idx]
    if (!feat) return
    el.dataset.cat = feat.cat || 'shipyard'
    el.dataset.case = feat.id
    const imgSrc = isSafeMediaUrl(feat.img) ? feat.img : '/images/hero-shipyard-day.jpg'
    const chipsHtml = (feat.tags || [feat.tag || '核心标杆'])
      .slice(0, 2)
      .map((t, ti) => `<span class="chip${ti === 1 ? ' green' : ''}">${esc(t)}</span>`)
      .join('')
    const kpiHtml = (feat.metrics || [])
      .slice(0, 3)
      .map(([v, l], ki) => `<div><b${ki === 1 ? ' class="is-green"' : ''}>${esc(v)}</b><span>${esc(l)}</span></div>`)
      .join('')
    el.innerHTML = `
      <div class="fc-thumb"><div class="chips">${chipsHtml}</div><img src="${esc(imgSrc)}" alt="${esc(feat.title)}" /></div>
      <div class="fc-body">
        <h3>${esc(feat.title)}</h3>
        <p>${esc(feat.summary || feat.desc || '')}</p>
        <div class="fc-kpis">${kpiHtml}</div>
        <div class="fc-foot"><span>点击查看挑战与落地方案详情</span><span>查看详情 →</span></div>
      </div>
    `
  })

  gridEl.innerHTML = rest
    .map((c) => {
      const imgSrc = isSafeMediaUrl(c.img) ? c.img : '/images/hero-shipyard-day.jpg'
      const metaHtml = (c.metrics || [])
        .slice(0, 3)
        .map(([v, l]) => `<div><b>${esc(v)}</b><span>${esc(l)}</span></div>`)
        .join('')
      return `
        <article class="card card-hover case-card" data-cat="${esc(c.cat || 'gov')}" data-case="${esc(c.id)}" style="cursor:pointer">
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
  // 同步控制旗舰卡片和下方网格
  document.querySelectorAll('[data-case]').forEach((c) => {
    c.style.display = currentCat === 'all' || c.dataset.cat === currentCat ? '' : 'none'
  })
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
document.getElementById('cdConsultBtn')?.addEventListener('click', () => {
  closeCase()
  const trigger = document.querySelector('[data-open-consult]')
  trigger?.click()
})
modal?.addEventListener('click', (e) => { if (e.target === modal) closeCase() })
addEventListener('keydown', (e) => { if (e.key === 'Escape') closeCase() })

onCmsReady((cms) => {
  const list = cms?.collections?.cases
  if (Array.isArray(list) && list.length) {
    renderDynamicCases(list)
  }
})
