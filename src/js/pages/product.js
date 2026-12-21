import { initCommon } from '../common.js'
import { initSubnav } from './shared.js'
import { createAutoShowcase, openDemoLightbox } from '../demo-stage.js'

initCommon()
initSubnav()

const modTabs = document.querySelector('#software .mod-tabs')
const btns = [...document.querySelectorAll('#modList button')]
const panes = [...document.querySelectorAll('#modPanel .mod-pane')]

if (btns.length && panes.length) {
  const getLiveItems = () =>
    panes.map((pane, idx) => {
      const img = pane.querySelector('.mod-photo img')
      const h3 = pane.querySelector('h3')
      const sub = pane.querySelector('.sub')
      const btnText = btns[idx]?.textContent?.replace(/^\d+\s*/, '').trim() || h3?.textContent || ''
      return {
        src: img?.getAttribute('src') || '',
        label: btnText,
        title: h3?.textContent?.trim() || btnText,
        desc: sub?.textContent?.trim() || '',
        lightBg: pane.querySelector('.mod-photo')?.classList.contains('is-c4d') || false
      }
    })

  const showcase = createAutoShowcase({
    container: modTabs,
    buttons: btns,
    duration: 8000,
    onSelect: (i) => {
      panes.forEach((p, k) => p.classList.toggle('is-active', k === i))
    }
  })

  // 为每个软件场景配图自动挂载「全屏放大查看」按钮与点击放大交互
  panes.forEach((pane, idx) => {
    const photo = pane.querySelector('.mod-photo')
    const img = photo?.querySelector('img')
    if (!photo || !img) return

    const fsBtn = document.createElement('button')
    fsBtn.type = 'button'
    fsBtn.className = 'st-pill is-fs mod-fs-btn'
    fsBtn.title = '全屏放大查看演示'
    fsBtn.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg><span>全屏查看</span>'

    const openFs = () => {
      showcase.pause()
      openDemoLightbox(getLiveItems(), idx, (syncedIdx) => {
        showcase.select(syncedIdx, { pause: true })
      })
    }

    fsBtn.addEventListener('click', openFs)
    img.style.cursor = 'zoom-in'
    img.addEventListener('click', openFs)
    photo.appendChild(fsBtn)
  })
}
