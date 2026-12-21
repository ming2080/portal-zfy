/**
 * 全站富结构集合默认数据 & 内置图库清单
 * 前台页面与管理后台共用同一份默认值，确保零偏差。
 */

export const DEFAULT_HERO_SLIDES = [
  {
    id: 'slide-1',
    img: '/images/hero-ship-dark.jpg',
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
    id: 'slide-2',
    img: '/images/hero-slide-bim.jpg',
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
    id: 'slide-3',
    img: '/images/scene-twin-04.jpg',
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
    id: 'slide-4',
    img: '/images/hero-slide-hardware.jpg',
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

export const DEFAULT_PLATFORM_STEPS = [
  {
    src: '/images/scene-light-01.jpg',
    lightBg: true,
    label: '舱内双频定位',
    tabSub: '防串舱 · 多模融合',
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
    label: 'AI 主动识别',
    tabSub: '10+ 算法 · 秒级锁定',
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
    tabSub: '票人位环 · 刚性联锁',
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
    label: '受限空间监护',
    tabSub: '定员 · 气体联动通风',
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
    label: '一键应急疏散',
    tabSub: '多端触达 · 秒级清点',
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

export const DEFAULT_CASES = [
  {
    id: 'c0',
    cat: 'shipyard',
    featured: true,
    img: '/images/hero-shipyard-day.jpg',
    tag: '核心标杆 · 智慧造船厂',
    tags: ['智慧造船厂', '数字孪生', '安全管控一体化'],
    title: '华东某大型船舶制造集团 · 全厂区安全管控一体化平台',
    summary: '舱内基站+RFID双频定位与厂区多模组合，贯通作业票四核验、受限空间监护与 10+ AI 主动识别系统。',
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
  {
    id: 'c_water',
    cat: 'gov',
    featured: false,
    img: '/images/biz-water-city.jpg',
    tag: '孪生水利',
    tags: ['智慧水利', '数字孪生流域', '四预平台'],
    title: '智慧水利数字孪生流域“四预”系统项目',
    summary: '自研数字孪生流域四预平台，落地多地水利部门支撑水资源预警调度。',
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
  {
    id: 'c_uni',
    cat: 'gov',
    featured: false,
    img: '/images/biz-hq-day.jpg',
    tag: '智慧校园',
    tags: ['智慧校园', '物联网平台', '综合运维'],
    title: '某大学演武运动场访客中心物联网平台项目',
    summary: '覆盖访客中心、地下科研配套与车库，统建四大运维与安全调度底座。',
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
  {
    id: 'c_energy',
    cat: 'gov',
    featured: false,
    img: '/images/biz-energy.jpg',
    tag: '能源园区',
    tags: ['能源园区', '智能化安防', '系统集成'],
    title: '某能源企业大型园区景观工程智能化项目',
    summary: '集成监控、智能照明、广播、门禁与车辆管理，构建园区统一安防体系。',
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
  {
    id: 'c_cabin',
    cat: 'shipyard',
    featured: false,
    img: '/images/mod-confined-day.jpg',
    tag: '船厂受限空间',
    tags: ['智慧造船厂', '受限空间', '气体在线'],
    title: '大型修造船基地 · 密闭舱室受限空间智能监护',
    summary: '基站+RFID双频定员、四合一气体在线预测与风机联动，实现密闭作业零事故。',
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
  {
    id: 'c_site',
    cat: 'industry',
    featured: false,
    img: '/images/biz-construction-day.jpg',
    tag: '工地 & 化工',
    tags: ['智慧工地', '智慧化工', '双重预防'],
    title: '大型交通枢纽智慧工地 & 化工园区双重预防平台',
    summary: '集成劳务实名、高支模深基坑监测、重大危险源预警与八大特殊作业闭环。',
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
  {
    id: 'c_ranch',
    cat: 'industry',
    featured: false,
    img: '/images/biz-ranch-day.jpg',
    tag: '智能牧场',
    tags: ['智能牧场', 'AI 个体识别', '环控物联'],
    title: '万头级现代乳业牧场 · AI 个体识别与智能环控',
    summary: '牛只视觉识别、智能项圈发情预警、THI 自动环控与低空无人机巡牧。',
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
]

export const DEFAULT_NEWS = [
  {
    id: 'n0',
    cat: 'company',
    catLabel: '企业要闻',
    featured: true,
    date: '2026 年',
    img: '/images/hero-shipyard-day.jpg',
    title: '福建中福云完成天使轮融资，全面加速智慧造船厂安全管控与数字孪生平台升级',
    summary: '本轮资金将重点投向自研数字孪生引擎、船厂舱内双频定位与工业安全 AI 算法研发。',
    body: [
      '福建中福云信息科技有限公司正式宣布于 2026 年完成天使轮融资。自 2014 年在福州成立以来，中福云深耕政企信息化与数字孪生技术，2025 年获评国家级科技型中小企业，业务已覆盖全国 30 个省市。',
      '<blockquote>“服务尽善尽美、技术精益求精”——向国内领先的信息化、数智化整体解决方案提供商稳步迈进。</blockquote>',
      '本轮融资资金将重点投入三大方向：第一，持续迭代核心主打产品「福盾 SafeYard OS 智慧造船厂安全管控一体化平台」，深化舱内与有限空间基站 + RFID 双频定位、厂区多定位技术组合应用、特殊作业“票-人-位-环”四核验及 10+ 边缘 AI 主动识别能力；第二，增强自研 3D GIS + 视频孪生数据中台在水利、校园、工地、化工与智能牧场等行业的快速交付能力；第三，拓展低空经济无人机集群管控与光储充检智慧能源业务生态。'
    ]
  },
  {
    id: 'n1',
    cat: 'product',
    catLabel: '产品发布',
    featured: false,
    date: '2025.12.08',
    img: '/images/biz-low-altitude.jpg',
    title: '中福云发布 AIoT 数字孪生、无人机低空经济与光储充检四大核心数智化解决方案',
    summary: '覆盖流域四预、1000m 以下低空集群调度与“光储充检”闭环运营。',
    body: [
      '结合多年大型政企项目实践，中福云正式对外发布新一轮全栈产品矩阵：涵盖 AIoT 实时数字孪生多场景应用、无人机应用数字化（低空经济）、光储充检智能管理一体化以及企业数智化升级转型低代码平台。',
      '在低空经济领域，平台面向真高 1000 米以下空域打造“天空地”一体化服务体系，结合 5G 专网实时回传与红外热成像 AI 识别，故障识别率超 95%，巡检效率提升 20 倍；在智慧能源领域，光储充检平台助力充电站与商业园区实现峰谷套利降本 15%–20%，同步提供动力电池健康安全检测与虚拟电厂响应能力。'
    ]
  },
  {
    id: 'n2',
    cat: 'company',
    catLabel: '企业要闻',
    featured: false,
    date: '2025.11.10',
    img: '/images/biz-water-city.jpg',
    title: '中福云数字孪生流域“四预”管理平台成功落地多地水利部门',
    summary: '支撑水资源态势预报、预警、预演、预案科学决策。',
    body: [
      '为助力政府水利部门推进水利信息大系统与智慧水利建设，中福云自研数字孪生流域“四预”管理平台已正式落地应用于某流域多地水利部门开展水资源预警调度。',
      '平台融合遥感影像、高精度 3D 流域地理模型与水文物联网实时监测数据，构建孪生水利一张图，全面支撑“预报、预警、预演、预案”四预业务闭环，帮助各级水利决策者精准洞察宏观水情趋势并对调度方案进行科学评估。'
    ]
  },
  {
    id: 'n4',
    cat: 'tech',
    catLabel: '技术专栏',
    featured: false,
    date: '2025.09.04',
    img: '/images/illu-positioning.jpg',
    title: '技术复盘：全钢结构船舱与有限空间如何通过“基站 + RFID 双频技术”实现稳定定位与预警？',
    summary: '拆解抗钢板屏蔽、防串舱判向与厂区多定位技术组合落地方案。',
    body: [
      '造船厂尤其是大型船舶密闭舱室与有限空间，钢板屏蔽与多径反射极强，传统单一无线定位方案不仅容易信号丢包与隔舱串层，而且施工布线复杂、维护成本高。',
      '中福云研发团队结合船厂真实工况，确立了“舱内双频主力 + 厂区多技术组合”的工程架构：在船舱内部与有限空间全部主要采用基站 + RFID 双频技术，具备强抗钢板屏蔽、防隔舱串层、精准判别进出方向、磁吸免打孔快装及终端低功耗长续航等优势；在室外干船坞、码头、分段车间与甲板区域，则按场景灵活组合蓝牙、UWB 等多种定位技术并统一融合上屏；在业务层同步打通本安四合一气体监测与电子作业票，超限前 3–5 分钟发出趋势预警并联动现场通风。'
    ]
  },
  {
    id: 'n3',
    cat: 'company',
    catLabel: '企业要闻',
    featured: false,
    date: '2025.07.17',
    img: '/images/biz-hq-day.jpg',
    title: '中福云通过 ISO-9001:2015 质量管理体系认证并获评国家级科技型中小企业',
    summary: '同步发布企业 ESG 报告，践行绿色低碳发展承诺。',
    body: [
      '福建中福云信息科技有限公司顺利通过 ISO-9001:2015 质量管理体系认证，并获评国家级科技型中小企业。同时，公司正式对外发布《福建中福云信息科技有限公司环境、社会和治理（ESG）报告》。',
      '长期以来，中福云已积累涵盖视频孪生、物联网、云计算、融合通信与医疗大数据等数十项计算机软件著作权，并获评 AAA 级信用企业、AAA 级诚信供应商与碳中和承诺示范单位，建立了规范严谨的研发与工程交付质控体系。'
    ]
  },
  {
    id: 'n5',
    cat: 'tech',
    catLabel: '技术专栏',
    featured: false,
    date: '2024.11.29',
    img: '/images/biz-energy.jpg',
    title: '获评信用评价 AAA 级信用企业及碳中和承诺示范单位，深化光储充检绿电布局',
    summary: '深化园区光储充检微电网与电池健康安全检测布局。',
    body: [
      '中福云顺利获评企业信用评价 AAA 级信用企业、绿色低碳诚信企业及碳中和承诺示范单位等多项权威认证。',
      '依托电力电子配套与 AI 能源调度算法优势，中福云持续深耕“光伏+储能+充电+检测”一体化智慧微电网建设，帮助商业园区、产业基地与公共充电场站最大限度消纳绿电、降低电网峰值冲击，以数字化手段推进双碳目标落地。'
    ]
  }
]

/** 站点内置精选配图库（public/images） */
export const BUILTIN_MEDIA = [
  { group: '品牌标识', name: '中福云原版 Logo', url: '/images/logo.png' },
  { group: '主视觉 Banner', name: '首页 Slide01 · 船舱双频定位 3D', url: '/images/hero-ship-dark.jpg' },
  { group: '主视觉 Banner', name: '首页 Slide02 · 3D GIS+BIM 孪生', url: '/images/hero-slide-bim.jpg' },
  { group: '主视觉 Banner', name: '首页 Slide03 · 有限空间管控联动', url: '/images/scene-twin-04.jpg' },
  { group: '主视觉 Banner', name: '首页 Slide04 · 工业安全终端矩阵', url: '/images/hero-slide-hardware.jpg' },
  { group: '主视觉 Banner', name: '产品页主视觉 · 软硬一体全家福', url: '/images/hw-daylight.jpg' },
  { group: '主视觉 Banner', name: '行业方案 3D Banner', url: '/images/banner-solutions.jpg' },
  { group: '主视觉 Banner', name: '成功案例 3D Banner', url: '/images/banner-cases.jpg' },
  { group: '主视觉 Banner', name: '新闻动态 3D Banner', url: '/images/banner-news.jpg' },
  { group: '主视觉 Banner', name: '关于我们 3D Banner', url: '/images/banner-about.jpg' },
  { group: '主视觉 Banner', name: '联系我们 3D Banner', url: '/images/banner-contact.jpg' },
  { group: '3D 场景插图', name: '一张图 01 · 舱内双频定位（浅底）', url: '/images/scene-light-01.jpg' },
  { group: '3D 场景插图', name: '一张图 02 · AI 主动识别（浅底）', url: '/images/scene-light-02.jpg' },
  { group: '3D 场景插图', name: '一张图 03 · 特殊作业四核验（浅底）', url: '/images/scene-light-03.jpg' },
  { group: '3D 场景插图', name: '一张图 04 · 受限空间监护（浅底）', url: '/images/scene-light-04.jpg' },
  { group: '3D 场景插图', name: '一张图 05 · 一键应急疏散（浅底）', url: '/images/scene-light-05.jpg' },
  { group: '3D 场景插图', name: '船舱双频定位三维剖面', url: '/images/illu-positioning.jpg' },
  { group: '智能硬件', name: '主基站通讯设备', url: '/images/hw-base-station.jpg' },
  { group: '智能硬件', name: '网络中继器', url: '/images/hw-repeater.jpg' },
  { group: '智能硬件', name: '四合一气体检测设备', url: '/images/hw-gas-detector.jpg' },
  { group: '智能硬件', name: '磁吸声光告警器', url: '/images/hw-alarm.jpg' },
  { group: '行业实景', name: '智慧造船厂实景', url: '/images/hero-shipyard-day.jpg' },
  { group: '行业实景', name: '船厂定位与作业现场', url: '/images/mod-positioning-day.jpg' },
  { group: '行业实景', name: '密闭舱室受限空间监护', url: '/images/mod-confined-day.jpg' },
  { group: '行业实景', name: '智慧工地综合监管', url: '/images/biz-construction-day.jpg' },
  { group: '行业实景', name: '智慧化工与能源园区', url: '/images/biz-chemical-day.jpg' },
  { group: '行业实景', name: '智能牧场数字化管理', url: '/images/biz-ranch-day.jpg' },
  { group: '行业实景', name: '智慧水利数字孪生流域', url: '/images/biz-water-city.jpg' },
  { group: '行业实景', name: '智慧校园与政企园区', url: '/images/biz-hq-day.jpg' },
  { group: '行业实景', name: '无人机低空经济巡检', url: '/images/biz-low-altitude.jpg' },
  { group: '行业实景', name: '光储充检智慧能源', url: '/images/biz-energy.jpg' },
  { group: '行业实景', name: '政企数智化研发与集成', url: '/images/biz-digital-day.jpg' },
  { group: '资质荣誉', name: 'AAA 信用与绿色低碳认证墙', url: '/images/certs-credit.jpg' },
  { group: '资质荣誉', name: '软件著作权与 ISO9001 认证墙', url: '/images/certs-ip.jpg' }
]
