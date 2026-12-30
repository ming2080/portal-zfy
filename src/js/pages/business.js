import { initCommon } from '../common.js'

initCommon()

/* 二级锚点高亮 */
const subLinks = [...document.querySelectorAll('#subnav a')]
if (subLinks.length) {
  const secs = subLinks.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean)
  const syncSub = () => {
    const y = scrollY + 170
    let active = secs[0]?.id
    secs.forEach((s) => { if (s.offsetTop <= y) active = s.id })
    subLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === `#${active}`))
  }
  addEventListener('scroll', syncSub, { passive: true })
  syncSub()
}

/* 硬件矩阵分类筛选 */
const filterBtns = [...document.querySelectorAll('#hwFilter button')]
const hwCards = [...document.querySelectorAll('#hwGallery .hw-card')]
if (filterBtns.length && hwCards.length) {
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.hw
      filterBtns.forEach((b) => b.classList.toggle('is-active', b === btn))
      hwCards.forEach((c) => {
        c.classList.toggle('is-hidden', cat !== 'all' && c.dataset.hw !== cat)
      })
    })
  })
}
