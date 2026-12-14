import { initCommon } from '../common.js'

initCommon()

const CASES = {
  c0: {
    img: '/images/hero-shipyard-day.jpg',
    tags: ['智慧造船厂', '数字孪生', '安全管控一体化'],
    title: '华东某大型船舶制造集团 · 全厂区安全管控一体化平台',
    desc: '覆盖 3 座干船坞、12 座分段制造车间与 18 艘在建大型船舶，基于中福云福盾 SafeYard OS 实现全厂人、机、环、船、作业全要素可视化闭环管控。',
    metrics: [['120万㎡', '数字孪生覆盖面积'], ['15,000+', '实时定位在网人数'], ['-71%', '现场违章同比下降']],
    pains: [
      '原有定位、视频、门禁、作业票系统割裂，告警多但闭环难',
      '全钢船舱金属屏蔽严重，传统定位易漂移串层',
      '日均动火/受限空间纸质作业票量大，监护人离岗难发现'
    ],
    sols: [
      '舱内与有限空间全面采用基站 + RFID 双频定位（抗全钢屏蔽、防串舱判向），厂区与船舶支持多种定位技术按场景组合漫游',
      '“票-人-位-环”四核验电子作业票，监护人离岗自动暂停作业',
      '边缘 AI 盒子实时分析现场违章，自动匹配定位人员推送班组长'
    ]
  },
  c_water: {
    img: '/images/biz-water-city.jpg',
    tags: ['智慧水利', '数字孪生流域', '四预平台'],
    title: '智慧水利数字孪生流域“四预”系统项目',
    desc: '为助力政府水利部门水利信息大系统建设，中福云自研数字孪生流域四预管理平台，已落地应用于某流域多地水利部门开展水资源预警调度。',
    metrics: [['四预闭环', '预报/预警/预演/预案'], ['3D GIS', '遥感+水文融合'], ['多地落地', '流域水资源调度']],
    pains: [
      '流域水文监测数据分散，汛期洪水演进与水资源调度缺乏直观预演手段',
      '传统二维报表难以支撑各级领导快速洞察宏观指标变化趋势'
    ],
    sols: [
      '融合遥感影像、高精度 3D 地形与水文物联网监测，打造孪生水利一张图',
      '构建“预报、预警、预演、预案”四预引擎，对调度决策结果进行客观评估'
    ]
  },
  c_uni: {
    img: '/images/biz-hq-day.jpg',
    tags: ['智慧校园', '物联网平台', '综合运维'],
    title: '某大学演武运动场访客中心物联网平台项目',
    desc: '本项目为某高校演武运动场改造工程中的核心智能化软件项目，覆盖访客中心入口、地下教育科研服务配套设施及地下车库等重点区域。',
    metrics: [['4 大平台', '物联/运维/服务/安全'], ['统一管控', '人 · 车 · 物全覆盖'], ['7×24h', '稳定运行保障']],
    pains: [
      '校园访客流量大，地下科研配套与车库设备种类繁多、分属不同子系统',
      '缺少统一综合运维与安全调度中枢，异常响应效率偏低'
    ],
    sols: [
      '建设统一物联网平台、综合运维管理平台、服务调度平台与安全调度平台',
      '整合安防、消防、停车与设备运行数据，形成校园“综合态势一张图”'
    ]
  },
  c_energy: {
    img: '/images/biz-energy.jpg',
    tags: ['能源园区', '智能化安防', '系统集成'],
    title: '某能源企业大型园区景观工程智能化项目',
    desc: '针对大型能源企业总部及园区环境特点，承建园区整体安防管理平台与弱电智能化系统集成工程，构建高可靠统一安全管理体系。',
    metrics: [['5 大领域', '监控/照明/广播/门禁/车辆'], ['统一平台', '集中可视化管控'], ['交钥匙', '设计施工运维一体']],
    pains: [
      '大型园区面积广、出入口多，监控、照明、广播、门禁与车辆管理彼此独立',
      '夜间景观照明能耗高，人工巡检与应急广播联动不足'
    ],
    sols: [
      '实施园区整体安防综合管理平台，无缝联动监控、门禁、车辆与广播系统',
      '引入智能照明策略与视频异常联动，显著提升园区安全等级与管理效率'
    ]
  },
  c_cabin: {
    img: '/images/mod-confined-day.jpg',
    tags: ['智慧造船厂', '受限空间', '气体在线'],
    title: '大型修造船基地 · 密闭舱室受限空间智能监护',
    desc: '面向修船压载舱、货油舱涂装除锈等高危受限空间作业，提供 30 分钟快速布防的便携式舱室安全监护套件。',
    metrics: [['216 舱', '并发在线监护'], ['0 事故', '窒息中毒零发生'], ['3.2s', '超限自动联动']],
    pains: [
      '手工登记进出舱室人员易错漏，险情发生时无法确认准确滞留人数',
      '便携气体仪无法远程监控浓度趋势，难以及时联动风机与撤人'
    ],
    sols: [
      '舱口与密闭舱室内采用基站 + RFID 双频定位技术叠加便携智能门禁，精准识别进出方向与实时在舱人数',
      '四合一防爆气体探头无线回传，超限前 3–5 分钟趋势预警并联动风机'
    ]
  },
  c_site: {
    img: '/images/biz-construction-day.jpg',
    tags: ['智慧工地', '智慧化工', '双重预防'],
    title: '大型交通枢纽智慧工地 & 化工园区双重预防平台',
    desc: '融合劳务实名、深基坑高支模监测及危化重大危险源在线监管，助力建筑施工与化工园区全面数字化升级。',
    metrics: [['-65%', '违章作业同比下降'], ['100%', '劳务实名在场率'], ['1,800+', '在线物联监测点']],
    pains: [
      '多方分包劳务与高危机械交叉作业多，人工监管难以做到全天候覆盖',
      '危化企业重大危险源与八大特殊作业监管标准高、台账压力大'
    ],
    sols: [
      '统一部署人脸闸机、危大工程传感监测与 10+ 边缘 AI 主动识别巡检',
      '严格按 GB 30871 落地特殊作业电子化与风险四色图双重预防闭环'
    ]
  },
  c_ranch: {
    img: '/images/biz-ranch-day.jpg',
    tags: ['智能牧场', 'AI 个体识别', '环控物联'],
    title: '万头级现代乳业牧场 · AI 个体识别与智能环控',
    desc: '将工业物联网与 AI 识别能力延伸至现代乳业规模化牧场，实现牛只健康繁育监测、智能环控与生物安全全链路数字化。',
    metrics: [['12,000 头', '在线监测规模'], ['+18%', '繁育受胎率提升'], ['-30%', '人工巡栏成本降低']],
    pains: [
      '万头牧场人工查情漏检率高，夏季热应激易造成产奶量下滑',
      '运奶车与外来人员消杀难留痕，草场广袤人工巡护成本高'
    ],
    sols: [
      '通道 AI 视觉个体/体况识别 + 智能项圈反刍发情 24 小时精准预警',
      'THI 热应激指数自动联动风机喷淋 + 无人机低空巡牧与车辆消杀溯源'
    ]
  }
}

const filterBtns = [...document.querySelectorAll('#caseFilter button')]
const cards = [...document.querySelectorAll('[data-case]')]
filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const cat = btn.dataset.cat
    filterBtns.forEach((b) => b.classList.toggle('is-active', b === btn))
    cards.forEach((c) => {
      c.style.display = (cat === 'all' || c.dataset.cat === cat) ? '' : 'none'
    })
  })
})

const modal = document.getElementById('caseModal')
const openCase = (id) => {
  const d = CASES[id]
  if (!d) return
  document.getElementById('cdImg').src = d.img
  document.getElementById('cdTitle').textContent = d.title
  document.getElementById('cdDesc').textContent = d.desc
  document.getElementById('cdTags').innerHTML = d.tags.map((t) => `<span class="chip">${t}</span>`).join('')
  document.getElementById('cdMetrics').innerHTML = d.metrics.map(([v, l]) => `<div><b>${v}</b><span>${l}</span></div>`).join('')
  document.getElementById('cdPains').innerHTML = d.pains.map((p) => `<li>${p}</li>`).join('')
  document.getElementById('cdSols').innerHTML = d.sols.map((s) => `<li>${s}</li>`).join('')
  modal.classList.add('is-open')
  modal.setAttribute('aria-hidden', 'false')
}
const closeCase = () => {
  modal.classList.remove('is-open')
  modal.setAttribute('aria-hidden', 'true')
}
cards.forEach((c) => c.addEventListener('click', () => openCase(c.dataset.case)))
document.getElementById('cdClose').addEventListener('click', closeCase)
modal.addEventListener('click', (e) => { if (e.target === modal) closeCase() })
addEventListener('keydown', (e) => { if (e.key === 'Escape') closeCase() })
