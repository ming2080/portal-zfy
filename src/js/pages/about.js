import { initCommon } from '../common.js'
import { initSubnav } from './shared.js'

initCommon()
initSubnav()

/* 立行电气风 · 企业文化三篇章切换（回顾以往 / 立足当下 / 展望未来） */
const cultureEl = document.getElementById('nsCulture')
if (cultureEl) {
  const btns = [...cultureEl.querySelectorAll('.ns-culture-tabs button')]
  const panes = [...cultureEl.querySelectorAll('.ns-culture-pane')]
  btns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = btn.dataset.ct
      btns.forEach((b) => b.classList.toggle('is-active', b === btn))
      panes.forEach((p) => p.classList.toggle('is-active', p.dataset.ctPane === idx))
    })
  })
}
