import { initCommon } from '../common.js'
import { createAutoShowcase, openDemoLightbox } from '../demo-stage.js'

initCommon()

/* =========================================================
   首页 Hero 四大核心竞争力专项轮播 + 底部核心产品条联动
   ========================================================= */
const HERO_SLIDES = [
  {
    badgeTag: '核心竞争力 01',
    badgeSub: '舱内与有限空间专属定位引擎',
    titleLine1: '舱内双频 RFID 精准定位',
    titleLine2: '抗全钢屏蔽 · 防隔舱串层',
    sub: '舱内与有限空间采用基站 + RFID 双频技术精准判别进出方向；厂区与船舶支持多种定位技术按需组合，单终端无缝漫游。',
    highlights: ['抗全钢屏蔽防隔舱串层', '厂区多技术按需组合', '磁吸快装 · 纯双频低功耗帽'],
    primaryText: '查看双频定位方案',
    primaryHref: '/product.html#software',
    secondaryText: '预约现场实测',
    secondaryHref: '/contact.html'
  },
  {
    badgeTag: '核心竞争力 02',
    badgeSub: '福盾 SafeYard OS · 实景数字孪生底座',
    titleLine1: '3D GIS + BIM 实景数字孪生',
    titleLine2: '随建造进度动态演进',
    sub: '融合厂区实景 3D GIS 与船舶分段 BIM 模型，从船坞合拢、舾装到试航全程同步演进，一屏掌控全厂人·机·物·环安全态势。',
    highlights: ['3D GIS + BIM 实景融合', '随建造进度 4D 同步演进', '边缘 AI 10+ 算法全域联动'],
    primaryText: '探索数字孪生平台',
    primaryHref: '/product.html',
    secondaryText: '预约方案演示',
    secondaryHref: '/contact.html'
  },
  {
    badgeTag: '核心竞争力 03',
    badgeSub: '高危作业与密闭舱室智能联锁',
    titleLine1: '作业票与有限空间管控联动',
    titleLine2: '票人位环四核验 · 秒级联锁',
    sub: '将动火、受限空间等高危作业规程转为系统刚性联锁，四合一气体超限前 3–5 分钟主动预警，秒级联动轴流风机与声光告警。',
    highlights: ['票 · 人 · 位 · 环四重核验', '四合一气体提前 3–5min 预警', '风机与声光毫秒级联锁'],
    primaryText: '了解作业管控闭环',
    primaryHref: '/product.html#software',
    secondaryText: '获取船厂方案',
    secondaryHref: '/contact.html'
  },
  {
    badgeTag: '核心竞争力 04',
    badgeSub: '端-传-感-警全系工业级自研硬件',
    titleLine1: '工业安全智能终端矩阵',
    titleLine2: '防爆耐候 · 磁吸快装即部署',
    sub: '面向船厂高湿盐雾与防爆工况自研核心终端：主基站通讯设备、网络中继器、四合一气体检测设备、声光告警器与双频安全帽。',
    highlights: ['主基站 + 中继器 IP67', 'Ex d IIC 四合一气体仪', '强磁声光 · 纯双频帽'],
    primaryText: '浏览硬件终端矩阵',
    primaryHref: '/product.html#hardware',
    secondaryText: '申请样机测试',
    secondaryHref: '/contact.html'
  }
]

const heroEl = document.getElementById('heroCarousel')
if (heroEl) {
  const dotBtns = [...document.querySelectorAll('#hcDots .hd-pill')]
  const visualSlides = [...heroEl.querySelectorAll('.hs-slide')]
  const copyEl = document.getElementById('hcCopy')
  const badgeTagEl = document.getElementById('hcBadgeTag')
  const badgeSubEl = document.getElementById('hcBadgeSub')
  const titleEl = document.getElementById('hcTitle')
  const subEl = document.getElementById('hcSub')
  const hlEl = document.getElementById('hcHighlights')
  const primaryBtn = document.getElementById('hcPrimaryBtn')
  const secondaryBtn = document.getElementById('hcSecondaryBtn')

  let heroFirst = true
  let fadeTimer = 0

  const renderHeroSlide = (i) => {
    const s = HERO_SLIDES[i]
    if (!s) return

    visualSlides.forEach((sl, k) => {
      const active = k === i
      sl.classList.toggle('is-active', active)
      sl.setAttribute('aria-hidden', String(!active))
    })

    const updateCopy = () => {
      if (badgeTagEl) badgeTagEl.textContent = s.badgeTag
      if (badgeSubEl) badgeSubEl.textContent = s.badgeSub
      if (titleEl) titleEl.innerHTML = `${s.titleLine1}<br/><span class="text-grad">${s.titleLine2}</span>`
      if (subEl) subEl.textContent = s.sub
      if (hlEl) {
        hlEl.innerHTML = s.highlights.map((t) => `<span><i></i>${t}</span>`).join('')
      }
      if (primaryBtn) {
        const span = primaryBtn.querySelector('span')
        if (span) span.textContent = s.primaryText
        primaryBtn.setAttribute('href', s.primaryHref)
      }
      if (secondaryBtn) {
        secondaryBtn.textContent = s.secondaryText
        secondaryBtn.setAttribute('href', s.secondaryHref)
      }
    }

    if (heroFirst) {
      heroFirst = false
      updateCopy()
      return
    }

    clearTimeout(fadeTimer)
    copyEl?.classList.add('is-switching')
    fadeTimer = setTimeout(() => {
      updateCopy()
      requestAnimationFrame(() => copyEl?.classList.remove('is-switching'))
    }, 150)
  }

  createAutoShowcase({
    container: heroEl,
    buttons: dotBtns,
    duration: 7200,
    pauseOnClick: false,
    onSelect: renderHeroSlide
  })
}

const STEPS = [
  {
    src: '/images/scene-light-01.jpg',
    lightBg: true,
    label: '舱内双频与组合定位',
    tag: '01 · 双频防串舱定位',
    screenTitle: 'SafeYard OS · 舱内双频 + 厂区多模融合定位',
    title: '舱内基站 + RFID 双频防串舱，厂区多技术按需组合',
    desc: '舱内与有限空间采用基站+RFID双频防串舱判向；厂区与船舶支持多种定位技术按场景组合应用，单终端无缝漫游。',
    points: [
      ['抗全钢屏蔽防串舱：', '穿透复杂钢结构隔舱，精准判别进出方向不串层。'],
      ['厂区多技术按需组合：', '船坞、车间与码头按工况组合蓝牙、UWB 融合上屏。'],
      ['磁吸快装长续航：', '免打孔快速布防，纯双频安全帽轻量化低功耗省维护。']
    ],
    metrics: [
      ['双频 RFID', '舱内防串舱主力'],
      ['99.9%', '进出方向判别精度'],
      ['多模融合', '全厂单终端漫游']
    ],
    flow: ['舱口双频感知识别', '孪生平台实时汇聚', '异常越界秒级告警'],
    hud: {
      beacons: [
        { x: '54%', y: '53%', tone: 'cyan' },
        { x: '43%', y: '62%', tone: 'cyan' }
      ],
      chips: [
        { pos: 'tl', tone: 'cyan', k: '在舱定位状态', v: '3# 舱 14 人 · 零串舱' },
        { pos: 'br', tone: 'green', k: '双频终端在线', v: '99.8% · 低功耗运行' }
      ]
    }
  },
  {
    src: '/images/scene-light-02.jpg',
    lightBg: true,
    label: 'AI 视觉主动识别',
    tag: '02 · 边缘 AI 主动识别',
    screenTitle: 'SafeYard OS · 10+ 船厂专属 AI 算法主动拦截',
    title: '边缘 AI 主动识别（10+ 算法），视频定位双向锁定',
    desc: '利旧接入厂区既有摄像机，叠加边缘算力盒实现 7×24 小时违章自动抓拍并关联定位责任人。',
    points: [
      ['10+ 专属安全算法：', '覆盖未戴安全帽、未系安全带、反光衣、烟火与离岗等场景。'],
      ['视频 × 定位双向绑定：', 'AI 抓拍后自动锁定人员姓名与班组，精准推送限期整改。'],
      ['既有监控利旧接入：', '兼容主流安防协议，单台边缘盒并发实时推理 16 路视频。']
    ],
    metrics: [
      ['10+ 类', '船厂核心 AI 算法'],
      ['<100ms', '边缘盒子实时推理'],
      ['-71%', '现场违章率降幅']
    ],
    flow: ['利旧视频实时抓取', '边缘盒毫秒级研判', '锁定责任人闭环整改'],
    hud: {
      beacons: [
        { x: '35%', y: '70%', tone: 'amber' },
        { x: '58%', y: '56%', tone: 'green' }
      ],
      chips: [
        { pos: 'tl', tone: 'cyan', k: '边缘算力推理', v: '16 路并发 · 86ms' },
        { pos: 'br', tone: 'amber', k: '主动拦截', v: '动火火花预警 · 已派单' }
      ]
    }
  },
  {
    src: '/images/scene-light-03.jpg',
    lightBg: true,
    label: '特殊作业四核验',
    tag: '03 · 作业许可硬联锁',
    screenTitle: 'SafeYard OS · 特殊作业“票-人-位-环”四核验',
    title: '“票-人-位-环”四核验，作业许可刚性联锁',
    desc: '将动火、受限空间、高处、临时用电等高危作业规程转化为平台自动校验的硬约束，全程可追溯。',
    points: [
      ['四重条件自动核验：', '开票即校验电子作业票、特种证资质、人员到位与气体达标。'],
      ['过程异常自动暂停：', '监护人离岗、无票闯入或环境超限时平台自动暂停作业票。'],
      ['移动签批留痕归档：', '扫码申请、电子签名与作业前后影像自动沉淀合规台账。']
    ],
    metrics: [
      ['4 重核验', '票/人/位/环联动'],
      ['100%', '高危作业闭环留痕'],
      ['-60%', '现场签批流转耗时']
    ],
    flow: ['移动端扫码开票', '四核验自动放行', '异常离岗实时暂停'],
    hud: {
      beacons: [
        { x: '51%', y: '29%', tone: 'green' },
        { x: '71%', y: '52%', tone: 'cyan' }
      ],
      chips: [
        { pos: 'tl', tone: 'green', k: '四核验放行状态', v: '票 ✓ 人 ✓ 位 ✓ 环 ✓' },
        { pos: 'br', tone: 'cyan', k: '电子围栏监护', v: '监护人在岗 · 作业中' }
      ]
    }
  },
  {
    src: '/images/scene-light-04.jpg',
    lightBg: true,
    label: '受限空间智能监护',
    tag: '04 · 密闭舱室一舱一档',
    screenTitle: 'SafeYard OS · 密闭舱室双频定员与四气联锁',
    title: '密闭舱室双频定员，气体超限前提前预警',
    desc: '面向压载舱、货油舱、双层底等高危有限空间，全自动盯防进出人数、在舱时长与有害气体浓度。',
    points: [
      ['舱口双频精准定员：', '主基站 + 中继器接力覆盖深舱，进出方向与在舱人数零错漏。'],
      ['四合一气体趋势预警：', 'O₂/CO/H₂S/LEL 隔爆探头无线回传，超限前 3–5 分钟预警。'],
      ['声光通风秒级联锁：', '异常即触发轴流风机加大通风、磁吸声光告警器与安全帽震动。']
    ],
    metrics: [
      ['3–5 min', '气体超限提前预警'],
      ['Ex d IIC', '隔爆四合一检测'],
      ['30 min', '新舱室快速布防']
    ],
    flow: ['双频定员 + 四气监测', '趋势预测提前预警', '风机与声光秒级联锁'],
    hud: {
      beacons: [
        { x: '60%', y: '63%', tone: 'cyan' },
        { x: '50%', y: '28%', tone: 'amber' }
      ],
      chips: [
        { pos: 'tl', tone: 'green', k: '四合一气体在线', v: 'O₂ 20.6% · LEL 0% · CO 0' },
        { pos: 'br', tone: 'cyan', k: '舱内双频核验', v: '在舱 2 人 · 通风联动正常' }
      ]
    }
  },
  {
    src: '/images/scene-light-05.jpg',
    lightBg: true,
    label: '一键应急疏散指挥',
    tag: '05 · 黄金 5 分钟应急',
    screenTitle: 'SafeYard OS · 一键应急疏散与秒级集结清点',
    title: '一键应急疏散，黄金 5 分钟秒级集结清点',
    desc: '突发险情时一键下发疏散指令，多端同步触达并实时核验集结点人员，精准锁定未撤离舱室。',
    points: [
      ['多端指令秒级触达：', '同步联动厂区广播、磁吸声光告警器、安全帽震动与 App。'],
      ['集结点自动核验：', '安全集结区自动清点已撤离名单，消除人工点名遗漏与耗时。'],
      ['未撤离舱位锁定：', '驾驶舱高亮标出滞留人员所在船号与舱室位置，辅助精准救援。']
    ],
    metrics: [
      ['<2s', '疏散指令多端触达'],
      ['5 min', '全船应急集结清点'],
      ['舱室级', '滞留人员精准锁定']
    ],
    flow: ['一键下发撤离指令', '广播/声光/帽震触达', '集结清点锁定未撤人'],
    hud: {
      beacons: [
        { x: '49.5%', y: '46.5%', tone: 'amber' },
        { x: '79%', y: '73%', tone: 'green' }
      ],
      chips: [
        { pos: 'tl', tone: 'amber', k: '应急疏散联动', v: '声光 + 安全帽震动已触达' },
        { pos: 'br', tone: 'green', k: '安全集结清点', v: '已撤离 142/142 · 全员安全' }
      ]
    }
  }
]

const gifEl = document.getElementById('twinGif')
if (gifEl) {
  const hub = document.getElementById('platformHub')
  const btns = [...document.querySelectorAll('#fsNav button')]
  const infoEl = document.getElementById('shInfo')
  const tagEl = document.getElementById('shTag')
  const screenTitleEl = document.getElementById('shScreenTitle')
  const titleEl = document.getElementById('noteTitle')
  const descEl = document.getElementById('noteDesc')
  const pointsEl = document.getElementById('shPoints')
  const metricsEl = document.getElementById('shMetrics')
  const flowEl = document.getElementById('shFlow')
  const hudEl = document.getElementById('shHud')
  const fsBtn = document.getElementById('twinFsBtn')

  setTimeout(() => {
    STEPS.slice(1).forEach((s) => { const im = new Image(); im.src = s.src })
  }, 600)

  let firstRender = true
  const applyStep = (i) => {
    const s = STEPS[i]
    const render = () => {
      btns.forEach((b, k) => b.setAttribute('aria-selected', String(k === i)))
      gifEl.src = s.src
      tagEl.textContent = s.tag
      screenTitleEl.textContent = s.screenTitle
      titleEl.textContent = s.title
      descEl.textContent = s.desc
      pointsEl.innerHTML = s.points
        .map(([k, v]) => `<li><span><b>${k}</b>${v}</span></li>`)
        .join('')
      metricsEl.innerHTML = s.metrics
        .map(([v, l]) => `<div><b>${v}</b><span>${l}</span></div>`)
        .join('')
      flowEl.innerHTML = s.flow
        .map((txt, idx) => `<div><em>0${idx + 1}</em><span>${txt}</span></div>`)
        .join('<i class="sh-flow-ar"></i>')
      if (hudEl && s.hud) {
        const beaconsHtml = s.hud.beacons
          .map((b) => `<span class="sh-beacon is-${b.tone}" style="left:${b.x};top:${b.y}"></span>`)
          .join('')
        const chipsHtml = s.hud.chips
          .map((c) => `<div class="sh-hud-chip pos-${c.pos} is-${c.tone}"><i></i><div><small>${c.k}</small><b>${c.v}</b></div></div>`)
          .join('')
        hudEl.innerHTML = beaconsHtml + chipsHtml
      }
    }

    if (firstRender) {
      firstRender = false
      render()
      return
    }

    infoEl.classList.add('is-fading')
    gifEl.classList.add('is-fading')
    hudEl?.classList.add('is-fading')
    setTimeout(() => {
      render()
      requestAnimationFrame(() => {
        infoEl.classList.remove('is-fading')
        gifEl.classList.remove('is-fading')
        hudEl?.classList.remove('is-fading')
      })
    }, 150)
  }

  const showcase = createAutoShowcase({
    container: hub,
    buttons: btns,
    duration: 7500,
    pauseOnClick: false,
    onSelect: applyStep
  })

  const openFs = () => {
    openDemoLightbox(STEPS, showcase.getIndex(), (syncedIdx) => {
      showcase.select(syncedIdx, { pause: false })
    })
  }

  fsBtn?.addEventListener('click', openFs)
  gifEl.style.cursor = 'zoom-in'
  gifEl.addEventListener('click', openFs)
}
