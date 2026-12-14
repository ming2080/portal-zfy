import { initCommon } from '../common.js'

initCommon()

const ARTICLES = {
  n0: {
    cat: '企业要闻', date: '2026 年', img: '/images/hero-shipyard-day.jpg',
    title: '福建中福云完成天使轮融资，全面加速智慧造船厂安全管控与数字孪生平台升级',
    body: [
      '福建中福云信息科技有限公司正式宣布于 2026 年完成天使轮融资。自 2014 年在福州成立以来，中福云深耕政企信息化与数字孪生技术，2025 年获评国家级科技型中小企业，业务已覆盖全国 30 个省市。',
      '<blockquote>“服务尽善尽美、技术精益求精”——向国内领先的信息化、数智化整体解决方案提供商稳步迈进。</blockquote>',
      '本轮融资资金将重点投入三大方向：第一，持续迭代核心主打产品「福盾 SafeYard OS 智慧造船厂安全管控一体化平台」，深化舱内与有限空间基站 + RFID 双频定位、厂区多定位技术组合应用、特殊作业“票-人-位-环”四核验及 10+ 边缘 AI 主动识别能力；第二，增强自研 3D GIS + 视频孪生数据中台在水利、校园、工地、化工与智能牧场等行业的快速交付能力；第三，拓展低空经济无人机集群管控与光储充检智慧能源业务生态。'
    ]
  },
  n1: {
    cat: '产品发布', date: '2025.12.08', img: '/images/biz-low-altitude.jpg',
    title: '中福云发布 AIoT 数字孪生、无人机低空经济与光储充检四大核心数智化解决方案',
    body: [
      '结合多年大型政企项目实践，中福云正式对外发布新一轮全栈产品矩阵：涵盖 AIoT 实时数字孪生多场景应用、无人机应用数字化（低空经济）、光储充检智能管理一体化以及企业数智化升级转型低代码平台。',
      '在低空经济领域，平台面向真高 1000 米以下空域打造“天空地”一体化服务体系，结合 5G 专网实时回传与红外热成像 AI 识别，故障识别率超 95%，巡检效率提升 20 倍；在智慧能源领域，光储充检平台助力充电站与商业园区实现峰谷套利降本 15%–20%，同步提供动力电池健康安全检测与虚拟电厂响应能力。'
    ]
  },
  n2: {
    cat: '企业要闻', date: '2025.11.10', img: '/images/biz-water-city.jpg',
    title: '中福云数字孪生流域“四预”管理平台成功落地多地水利部门',
    body: [
      '为助力政府水利部门推进水利信息大系统与智慧水利建设，中福云自研数字孪生流域“四预”管理平台已正式落地应用于某流域多地水利部门开展水资源预警调度。',
      '平台融合遥感影像、高精度 3D 流域地理模型与水文物联网实时监测数据，构建孪生水利一张图，全面支撑“预报、预警、预演、预案”四预业务闭环，帮助各级水利决策者精准洞察宏观水情趋势并对调度方案进行科学评估。'
    ]
  },
  n3: {
    cat: '企业要闻', date: '2025.07.17', img: '/images/biz-hq-day.jpg',
    title: '中福云通过 ISO-9001:2015 质量管理体系认证并获评国家级科技型中小企业',
    body: [
      '福建中福云信息科技有限公司顺利通过 ISO-9001:2015 质量管理体系认证，并获评国家级科技型中小企业。同时，公司正式对外发布《福建中福云信息科技有限公司环境、社会和治理（ESG）报告》。',
      '长期以来，中福云已积累涵盖视频孪生、物联网、云计算、融合通信与医疗大数据等数十项计算机软件著作权，并获评 AAA 级信用企业、AAA 级诚信供应商与碳中和承诺示范单位，建立了规范严谨的研发与工程交付质控体系。'
    ]
  },
  n4: {
    cat: '技术专栏', date: '2025.09.04', img: '/images/illu-positioning.jpg',
    title: '技术复盘：全钢结构船舱与有限空间如何通过“基站 + RFID 双频技术”实现稳定定位与预警？',
    body: [
      '造船厂尤其是大型船舶密闭舱室与有限空间，钢板屏蔽与多径反射极强，传统单一无线定位方案不仅容易信号丢包与隔舱串层，而且施工布线复杂、维护成本高。',
      '中福云研发团队结合船厂真实工况，确立了“舱内双频主力 + 厂区多技术组合”的工程架构：在船舱内部与有限空间全部主要采用基站 + RFID 双频技术，具备强抗钢板屏蔽、防隔舱串层、精准判别进出方向、磁吸免打孔快装及终端低功耗长续航等优势；在室外干船坞、码头、分段车间与甲板区域，则按场景灵活组合蓝牙、UWB 等多种定位技术并统一融合上屏；在业务层同步打通本安四合一气体监测与电子作业票，超限前 3–5 分钟发出趋势预警并联动现场通风。'
    ]
  },
  n5: {
    cat: '技术专栏', date: '2024.11.29', img: '/images/biz-energy.jpg',
    title: '获评信用评价 AAA 级信用企业及碳中和承诺示范单位，深化光储充检绿电布局',
    body: [
      '中福云顺利获评企业信用评价 AAA 级信用企业、绿色低碳诚信企业及碳中和承诺示范单位等多项权威认证。',
      '依托电力电子配套与 AI 能源调度算法优势，中福云持续深耕“光伏+储能+充电+检测”一体化智慧微电网建设，帮助商业园区、产业基地与公共充电场站最大限度消纳绿电、降低电网峰值冲击，以数字化手段推进双碳目标落地。'
    ]
  }
}

const btns = [...document.querySelectorAll('#newsFilter button')]
const items = [...document.querySelectorAll('[data-news]')]
btns.forEach((b) => {
  b.addEventListener('click', () => {
    const cat = b.dataset.cat
    btns.forEach((x) => x.classList.toggle('is-active', x === b))
    items.forEach((it) => { it.style.display = (cat === 'all' || it.dataset.cat === cat) ? '' : 'none' })
  })
})

const modal = document.getElementById('newsModal')
const openArt = (id) => {
  const a = ARTICLES[id]
  if (!a) return
  document.getElementById('ndCat').textContent = a.cat
  document.getElementById('ndDate').textContent = a.date
  document.getElementById('ndTitle').textContent = a.title
  document.getElementById('ndImg').src = a.img
  document.getElementById('ndBody').innerHTML = a.body.map((p) => (p.startsWith('<blockquote') ? p : `<p>${p}</p>`)).join('')
  modal.classList.add('is-open')
  modal.setAttribute('aria-hidden', 'false')
}
const closeArt = () => {
  modal.classList.remove('is-open')
  modal.setAttribute('aria-hidden', 'true')
}
items.forEach((it) => it.addEventListener('click', () => openArt(it.dataset.news)))
document.getElementById('ndClose').addEventListener('click', closeArt)
modal.addEventListener('click', (e) => { if (e.target === modal) closeArt() })
addEventListener('keydown', (e) => { if (e.key === 'Escape') closeArt() })
