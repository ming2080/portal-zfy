import { initCommon } from '../common.js'
import { initSubnav } from './shared.js'

initCommon()
initSubnav()

const btns = [...document.querySelectorAll('#modList button')]
const panes = [...document.querySelectorAll('#modPanel .mod-pane')]
btns.forEach((b, i) => {
  b.addEventListener('click', () => {
    btns.forEach((x, k) => x.classList.toggle('is-active', k === i))
    panes.forEach((p, k) => p.classList.toggle('is-active', k === i))
  })
})
