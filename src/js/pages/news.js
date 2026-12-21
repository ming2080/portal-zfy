import { initCommon } from '../common.js'
import { DEFAULT_NEWS } from '../cms/defaults.js'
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

const CAT_LABELS = { company: '企业要闻', product: '产品发布', tech: '技术专栏' }

let articleList = DEFAULT_NEWS.map((a) => ({ ...a }))
let currentCat = 'all'

const filterEl = document.getElementById('newsFilter')
const rowsEl = document.querySelector('.news-rows')
const modal = document.getElementById('newsModal')

function applyCategoryFilter() {
  const items = [...document.querySelectorAll('[data-news]')]
  items.forEach((it) => {
    it.style.display = currentCat === 'all' || it.dataset.cat === currentCat ? '' : 'none'
  })
}

function renderDynamicNews(items) {
  if (!rowsEl || !Array.isArray(items) || !items.length) return
  articleList = items

  const feat = items.find((x) => x.featured) || items[0]
  const rest = items.filter((x) => x.id !== feat.id)

  const featEl = document.querySelector('article.case-feature[data-news]')
  if (featEl && feat) {
    featEl.dataset.cat = feat.cat || 'company'
    featEl.dataset.news = feat.id
    const imgSrc = isSafeMediaUrl(feat.img) ? feat.img : '/images/hero-shipyard-day.jpg'
    const catName = feat.catLabel || CAT_LABELS[feat.cat] || '企业要闻'
    featEl.innerHTML = `
      <div class="thumb"><img src="${esc(imgSrc)}" alt="${esc(feat.title)}" /></div>
      <div class="body">
        <div class="chips"><span class="chip">头条 · ${esc(catName)}</span><span class="chip green">${esc(feat.date || '')}</span></div>
        <h3>${esc(feat.title)}</h3>
        <p style="color:var(--text-2);font-size:14.5px">${esc(feat.summary || '')}</p>
        <span style="margin-top:auto;padding-top:10px;color:var(--brand);font-weight:600;font-size:14px">阅读全文 →</span>
      </div>
    `
  }

  rowsEl.innerHTML = rest
    .map((a) => {
      const catName = a.catLabel || CAT_LABELS[a.cat] || '企业要闻'
      const chipCls = a.cat === 'company' ? 'chip green' : 'chip'
      return `
        <article class="news-row" data-cat="${esc(a.cat || 'company')}" data-news="${esc(a.id)}">
          <time>${esc(a.date || '')}</time>
          <span class="${chipCls}">${esc(catName)}</span>
          <div><h3>${esc(a.title)}</h3><p>${esc(a.summary || '')}</p></div>
          <span class="ar"><svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 8h10M9 4l4 4-4 4"/></svg></span>
        </article>
      `
    })
    .join('')

  applyCategoryFilter()
}

filterEl?.addEventListener('click', (e) => {
  const b = e.target.closest('button[data-cat]')
  if (!b) return
  currentCat = b.dataset.cat
  filterEl.querySelectorAll('button').forEach((x) => x.classList.toggle('is-active', x === b))
  applyCategoryFilter()
})

const openArt = (id) => {
  const a = articleList.find((x) => x.id === id)
  if (!a || !modal) return
  document.getElementById('ndCat').textContent = a.catLabel || CAT_LABELS[a.cat] || '企业要闻'
  document.getElementById('ndDate').textContent = a.date || ''
  document.getElementById('ndTitle').textContent = a.title || ''
  document.getElementById('ndImg').src = isSafeMediaUrl(a.img) ? a.img : '/images/hero-shipyard-day.jpg'
  const paras = Array.isArray(a.body) ? a.body : String(a.body || '').split(/\n+/).filter(Boolean)
  document.getElementById('ndBody').innerHTML = paras
    .map((p) => {
      const trimmed = String(p).trim()
      if (trimmed.startsWith('>')) {
        return `<blockquote>${esc(trimmed.replace(/^>\s*/, ''))}</blockquote>`
      }
      if (trimmed.startsWith('<blockquote>') && trimmed.endsWith('</blockquote>')) {
        return `<blockquote>${esc(trimmed.slice(12, -13))}</blockquote>`
      }
      return `<p>${esc(trimmed)}</p>`
    })
    .join('')
  modal.classList.add('is-open')
  modal.setAttribute('aria-hidden', 'false')
}

const closeArt = () => {
  if (!modal) return
  modal.classList.remove('is-open')
  modal.setAttribute('aria-hidden', 'true')
}

document.addEventListener('click', (e) => {
  const it = e.target.closest('[data-news]')
  if (it) openArt(it.dataset.news)
})
document.getElementById('ndClose')?.addEventListener('click', closeArt)
modal?.addEventListener('click', (e) => { if (e.target === modal) closeArt() })
addEventListener('keydown', (e) => { if (e.key === 'Escape') closeArt() })

onCmsReady((cms) => {
  const list = cms?.collections?.news
  if (Array.isArray(list) && list.length) {
    renderDynamicNews(list)
  }
})
