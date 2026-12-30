import { initCommon } from '../common.js'
import { initSubnav } from './shared.js'

initCommon()
initSubnav()

/* 品茗风智慧工地 8 大功能交互切换 */
const pmBox = document.getElementById('pmFnBox')
if (pmBox) {
  const btns = [...pmBox.querySelectorAll('.pm-fn-tabs button')]
  const panes = [...pmBox.querySelectorAll('.pm-fn-pane')]
  btns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = btn.dataset.pm
      btns.forEach((b) => b.classList.toggle('is-active', b === btn))
      panes.forEach((p) => p.classList.toggle('is-active', p.dataset.pmPane === idx))
    })
  })
}
