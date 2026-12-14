import { initCommon } from '../common.js'

initCommon()

const STEPS = [
  {
    gif: '/images/demo-01-positioning.gif',
    title: '舱内基站 + RFID 双频防串舱，厂区多技术按需组合',
    desc: '舱内与有限空间采用基站+RFID双频防串舱判向；厂区与船舶支持多种定位技术按场景组合应用。'
  },
  {
    gif: '/images/demo-02-ai-vision.gif',
    title: '边缘 AI 主动识别（10+ 算法），视频定位双向锁定',
    desc: '10+ 船厂专属 AI 算法主动识别安全帽、安全带、烟火与离岗等违章，即时关联责任人与班组长。'
  },
  {
    gif: '/images/demo-03-permit.gif',
    title: '“票-人-位-环”四核验，作业许可刚性联锁',
    desc: '动火、受限空间、高处、临电等特殊作业电子化闭环，监护人离岗或气体异常时自动暂停作业。'
  },
  {
    gif: '/images/demo-04-confined.gif',
    title: '密闭舱室双频定员，气体超限前提前预警',
    desc: '舱口基站+RFID双频核验进出人数，四合一气体异常秒级联动风机与安全帽震动。'
  },
  {
    gif: '/images/demo-06-emergency.gif',
    title: '一键应急疏散，黄金 5 分钟秒级集结清点',
    desc: '广播、安全帽震动与 App 同步触达，精准锁定未撤离人员舱室位置。'
  }
]

const gifEl = document.getElementById('twinGif')
if (gifEl) {
  const btns = [...document.querySelectorAll('#fsNav button')]
  const titleEl = document.getElementById('noteTitle')
  const descEl = document.getElementById('noteDesc')
  let idx = 0, timer

  setTimeout(() => {
    STEPS.slice(1).forEach((s) => { const im = new Image(); im.src = s.gif })
  }, 1200)

  const setStep = (i) => {
    idx = i
    btns.forEach((b, k) => b.classList.toggle('is-active', k === i))
    gifEl.src = STEPS[i].gif
    titleEl.textContent = STEPS[i].title
    descEl.textContent = STEPS[i].desc
  }
  const startAuto = () => {
    clearInterval(timer)
    timer = setInterval(() => setStep((idx + 1) % btns.length), 7500)
  }
  btns.forEach((b, i) => b.addEventListener('click', () => { setStep(i); startAuto() }))
  startAuto()
}
