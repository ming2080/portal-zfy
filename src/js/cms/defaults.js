/**
 * 全站富结构集合默认数据 & 内置图库清单
 * 前台页面与管理后台共用同一份默认值，确保零偏差。
 */

export const DEFAULT_HERO_SLIDES = [
  {
    id: 'slide-1',
    img: '/images/hero-ship-dark.jpg',
    badgeTag: '精准定位 · 01',
    badgeSub: '全钢舱室与有限空间专属能力',
    titleLine1: '全钢船舱精准定位',
    titleLine2: '抗屏蔽干扰 · 防隔舱串层',
    sub: '攻克全钢船体复杂屏蔽难题，精准判别舱室进出方向，实现厂区与在建船舶全场景无缝覆盖。',
    highlights: ['抗全钢屏蔽防串层', '全厂全域无缝漫游', '便携快装 · 长效续航'],
    primaryText: '查看定位能力',
    primaryHref: '/product.html#software',
    secondaryText: '预约现场实测',
    secondaryHref: '/contact.html'
  },
  {
    id: 'slide-2',
    img: '/images/hero-slide-bim.jpg',
    badgeTag: '实景孪生 · 02',
    badgeSub: '福盾 SafeYard OS · 统一管控底座',
    titleLine1: '全厂三维实景孪生',
    titleLine2: '随建造进度动态演进',
    sub: '同步还原厂区实景与在建船舶进度，一屏统筹人、机、物、环全域安全态势。',
    highlights: ['全厂实景三维呈现', '随建造进度动态演进', '10+ 场景 AI 主动预警'],
    primaryText: '探索数字孪生平台',
    primaryHref: '/product.html',
    secondaryText: '预约方案演示',
    secondaryHref: '/contact.html'
  },
  {
    id: 'slide-3',
    img: '/images/scene-twin-04.jpg',
    badgeTag: '作业联锁 · 03',
    badgeSub: '高危作业与密闭舱室主动防护',
    titleLine1: '作业许可与有限空间联动',
    titleLine2: '四重核验 · 秒级联锁',
    sub: '高危作业全流程自动校验，有害气体超限前提前预警，秒级联动通风与撤离。',
    highlights: ['票 · 人 · 位 · 环四核验', '气体超限提前预警', '通风声光秒级联锁'],
    primaryText: '了解作业管控闭环',
    primaryHref: '/product.html#software',
    secondaryText: '获取船厂方案',
    secondaryHref: '/contact.html'
  },
  {
    id: 'slide-4',
    img: '/images/hero-slide-hardware.jpg',
    badgeTag: '智能终端 · 04',
    badgeSub: '全系工业级安全感知设备',
    titleLine1: '工业安全智能终端矩阵',
    titleLine2: '防爆耐候 · 快装即部署',
    sub: '专为船厂高湿盐雾与高危工况打造，集通讯、监测、告警与定位终端于一体。',
    highlights: ['IP67 工业级防护', '高危区防爆气体监测', '强磁快装 · 轻量化安全帽'],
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
    label: '船舱精准定位',
    tabSub: '防串舱 · 全域覆盖',
    tag: '01 · 船舱精准定位',
    screenTitle: 'SafeYard OS · 全钢船舱与厂区全域定位',
    title: '全钢船舱精准防串层，厂区全域无缝漫游',
    desc: '攻克船舱钢结构屏蔽难题，精准判别进出方向；船坞、车间与在建船舶全域融合上屏。',
    points: [
      ['抗屏蔽防串舱：', '穿透复杂钢结构隔舱，精准判别进出方向不串层。'],
      ['全厂无缝漫游：', '室外船坞与密闭舱室统一呈现，单终端跨区无感切换。'],
      ['便携快装续航：', '免打孔快速布防，轻量化安全帽长效续航省维护。']
    ],
    metrics: [
      ['舱室级', '防串舱精准定员'],
      ['99.9%', '进出方向判别精度'],
      ['全域一体', '全厂单终端漫游']
    ],
    flow: ['舱口精准感知识别', '孪生平台实时汇聚', '异常越界秒级告警'],
    hud: {
      beacons: [
        { x: '54%', y: '53%', tone: 'cyan' },
        { x: '43%', y: '62%', tone: 'cyan' }
      ],
      chips: [
        { pos: 'tl', tone: 'cyan', k: '在舱定位状态', v: '3# 舱 14 人 · 零串舱' },
        { pos: 'br', tone: 'green', k: '定位终端在线', v: '99.8% · 长效续航' }
      ]
    }
  },
  {
    src: '/images/scene-light-02.jpg',
    lightBg: true,
    label: 'AI 主动识别',
    tabSub: '10+ 场景 · 精准闭环',
    tag: '02 · AI 主动识别',
    screenTitle: 'SafeYard OS · 10+ 船厂专属 AI 主动拦截',
    title: 'AI 视觉主动识别（10+ 场景），违章锁定责任人',
    desc: '平滑利旧厂区既有监控，实现全天候违章自动抓拍并精准关联责任人闭环整改。',
    points: [
      ['10+ 专属场景：', '覆盖未戴安全帽、未系安全带、反光衣、烟火与离岗等场景。'],
      ['违章绑定责任人：', '抓拍后自动关联人员姓名与班组，推送移动端限期整改。'],
      ['既有监控利旧：', '无需更换现有摄像机，快速赋能全厂区主动安防监管。']
    ],
    metrics: [
      ['10+ 类', '船厂核心 AI 场景'],
      ['实时研判', '现场违章即时拦截'],
      ['-71%', '现场违章率降幅']
    ],
    flow: ['利旧视频实时抓取', '智能引擎即时研判', '锁定责任人闭环整改'],
    hud: {
      beacons: [
        { x: '35%', y: '70%', tone: 'amber' },
        { x: '58%', y: '56%', tone: 'green' }
      ],
      chips: [
        { pos: 'tl', tone: 'cyan', k: 'AI 视觉巡检', v: '全天候在线 · 实时分析' },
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
    desc: '将动火、受限空间、高处与临电等高危作业规程转化为平台自动核验的硬约束。',
    points: [
      ['四重条件核验：', '开票即校验电子作业票、特种资质、人员到位与环境达标。'],
      ['异常自动暂停：', '监护人离岗、无票闯入或环境超限时平台自动暂停作业。'],
      ['移动留痕归档：', '扫码申请、电子签名与作业影像自动沉淀合规电子台账。']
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
    screenTitle: 'SafeYard OS · 密闭舱室定员与气体联锁',
    title: '密闭舱室精准定员，气体超限前提前预警',
    desc: '面向压载舱、货油舱、双层底等高危有限空间，全自动盯防在舱人数与气体安全。',
    points: [
      ['舱口精准定员：', '精准核验深舱进出方向与实时在舱人数，消除人工错漏。'],
      ['气体趋势预警：', '防爆气体监测无线回传，超限前 3–5 分钟主动发出预警。'],
      ['声光通风联锁：', '异常秒级联动现场通风、磁吸声光告警器与安全帽震动。']
    ],
    metrics: [
      ['3–5 min', '气体超限提前预警'],
      ['工业防爆', '四合一在线监测'],
      ['30 min', '新舱室快速布防']
    ],
    flow: ['进出定员 + 气体监测', '趋势预测提前预警', '风机与声光秒级联锁'],
    hud: {
      beacons: [
        { x: '60%', y: '63%', tone: 'cyan' },
        { x: '50%', y: '28%', tone: 'amber' }
      ],
      chips: [
        { pos: 'tl', tone: 'green', k: '气体在线监测', v: '舱室环境达标 · 实时回传' },
        { pos: 'br', tone: 'cyan', k: '舱室实时核验', v: '在舱 2 人 · 通风联动正常' }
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
    desc: '突发险情时一键下发疏散指令，多端同步触达并自动清点，精准锁定未撤离舱室。',
    points: [
      ['多端秒级触达：', '同步联动厂区广播、声光告警器、安全帽震动与移动端。'],
      ['集结自动核验：', '安全集结区自动清点撤离名单，告别耗时易漏的人工点名。'],
      ['未撤离精准锁定：', '驾驶舱高亮标出滞留人员所在船号与舱室，辅助精准救援。']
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
    id: 'c_dongnan',
    cat: 'shipyard',
    featured: true,
    img: '/images/hero-shipyard-day.jpg',
    tag: '核心标杆 · 智慧船厂',
    tags: ['智慧船厂', '东南船厂', '安全管控一体化'],
    title: '东南船厂 · 智慧船厂安全管控一体化平台',
    summary: '全钢船舱精准定位与 AOA/蓝牙厂区漫游，贯通作业票四核验、受限空间监护与 10+ AI 主动识别。',
    desc: '针对东南船厂大型船舶建造现场全钢舱室屏蔽强、密闭作业风险高与外协监管难等核心痛点，基于福盾 SafeYard OS 与全套无标防爆感知终端，实现全厂人、机、环、船、作业全要素可视化闭环管控。',
    metrics: [['-71%', '现场违章率同比下降'], ['0 事故', '受限空间窒息事故'], ['99.9%', '全钢舱室判向精度']],
    pains: [
      '原有定位、视频、门禁与作业票系统割裂，现场告警难以闭环整改',
      '全钢船舱屏蔽严重，传统定位方案易漂移串层、难以精准定员',
      '高危纸质作业票审批流转慢，监护人离岗难以及时发现干预'
    ],
    sols: [
      '部署全钢船舱抗屏蔽防串层定位 + AOA/蓝牙厂区全域覆盖体系，单终端无感漫游',
      '落地“票-人-位-环”四核验电子作业票与气体趋势提前 3–5 分钟预警联动通风',
      '平滑利旧现场既有监控实现 10+ 场景 AI 违章主动识别，自动匹配责任人闭环'
    ]
  },
  {
    id: 'c_nanping',
    cat: 'farm',
    featured: true,
    img: '/images/case-nanping-deer.jpg',
    tag: '核心标杆 · 智慧养殖场',
    tags: ['智慧养殖场', '南平鹿场', '无标感知终端'],
    title: '南平鹿场 · 梅花鹿智慧养殖与全域管护平台',
    summary: '部署无标防水定位项圈/耳标与鹿舍环境环控终端，实现鹿群实时定位、越栏预警与温湿自动调控。',
    desc: '立足福建南平生态山地梅花鹿养殖场真实工况，基于福牧 SmartRanch OS 与全套无标农牧智能硬件，打通鹿群精准定位清点、健康与繁育/产茸预警、圈舍智能环控与品质溯源全链路。',
    metrics: [['100%', '鹿群档案与定位覆盖'], ['-35%', '人工巡栏清点耗时'], ['+22%', '健康与繁育预警率']],
    pains: [
      '山地散养与大面积圈舍人工巡栏盘点耗时费力，越栏离群风险难以及时发现',
      '梅花鹿发情繁育、产茸期及早期疾病依赖老师傅经验，易错失最佳干预期',
      '鹿舍温湿度与氨气波动大，人工开关通风降温滞后影响鹿群健康与品质'
    ],
    sols: [
      '为鹿群佩戴无标 IP68 轻量化定位项圈与耳标，自动盘点并支持电子围栏越栏告警',
      '24 小时分析活动量与采食节律，提前预警健康异常并精准推送繁育与管护提醒',
      '部署养殖场环境传感与环控终端，自动联动风机湿帘并建立一鹿一码全周期溯源档案'
    ]
  },
  {
    id: 'c_site',
    cat: 'construction',
    featured: false,
    img: '/images/biz-construction-day.jpg',
    tag: '智慧工地',
    tags: ['智慧工地', '数字孪生', '危大监测'],
    title: '大型交通枢纽 · 智慧工地全要素监管平台',
    summary: '集成三维数字孪生、劳务实名、深基坑高支模 24h 监测与扬尘自动喷淋联动。',
    desc: '依托福筑 SmartSite OS 智慧工地云平台，整合现场三维实景、远程一键广播调度、劳务实名、危大工程监测与绿色双碳统计，全面赋能工程项目安全、质量与进度管控。',
    metrics: [['-65%', '违章作业同比下降'], ['100%', '劳务实名在场率'], ['1,800+', '在线物联监测点']],
    pains: [
      '多方分包与高危机械交叉作业多，人工监管难全天候覆盖',
      '深基坑、高支模与扬尘噪声监管实时性不足，跨工地调度效率低'
    ],
    sols: [
      '部署数字孪生指挥中心与远程一键广播调度，现场隐患秒级喊话闭环',
      '落地劳务实名定位、危大工程 24 小时自动预警与扬尘超标自动降尘喷淋'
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
    summary: '自研数字孪生流域四预平台，落地多地水利部门支撑水资源态势预报与科学调度。',
    desc: '中福云自研数字孪生流域四预管理平台，已成功落地某流域多地水利部门开展水资源预警与科学调度。',
    metrics: [['四预闭环', '预报/预警/预演/预案'], ['三维孪生', '全域水情可视'], ['多地落地', '流域水资源调度']],
    pains: [
      '流域水文监测数据分散，汛期演进与调度缺乏直观预演手段',
      '传统二维报表难以支撑各级领导快速洞察宏观指标趋势'
    ],
    sols: [
      '融合流域实景三维与水文监测数据，打造孪生水利一张图',
      '构建“预报、预警、预演、预案”闭环引擎，客观评估调度成效'
    ]
  },
  {
    id: 'c_uni',
    cat: 'gov',
    featured: false,
    img: '/images/biz-hq-day.jpg',
    tag: '智慧校园',
    tags: ['智慧校园', '物联网平台', '综合运维'],
    title: '某大学演武运动场访客中心物联平台',
    summary: '覆盖访客中心、地下科研配套与车库，统建综合运维、物联与安全调度四大底座。',
    desc: '作为某高校演武运动场改造核心智能化项目，全面覆盖访客中心入口、地下科研服务配套及车库等重点区域。',
    metrics: [['4 大平台', '物联/运维/服务/安全'], ['100%', '人 · 车 · 物全纳管'], ['7×24h', '稳定运行保障']],
    pains: [
      '访客流量大，地下科研配套与车库子系统众多、彼此孤立',
      '缺少统一运维与安全调度中枢，异常响应效率偏低'
    ],
    sols: [
      '统建综合运维、物联感知、服务调度与安全调度四大核心平台',
      '整合安防、消防、停车与设备数据，形成校园综合态势一张图'
    ]
  },
  {
    id: 'c_energy',
    cat: 'gov',
    featured: false,
    img: '/images/biz-energy.jpg',
    tag: '新能源园区',
    tags: ['新能源光储充检', '园区安防', '交钥匙交付'],
    title: '某能源企业大型园区智能化与光储充检项目',
    summary: '统建园区综合安防与光储充检微电网协同调度，实现绿电消纳与峰谷用能降本。',
    desc: '针对大型能源企业总部及园区环境特点，承建园区统一安防管理平台与光储充检智慧微电网一体化工程，打造高可靠低碳园区。',
    metrics: [['-18%', '园区综合电费降幅'], ['5 大系统', '安防照明门禁联动'], ['交钥匙', '设计施工运维一体']],
    pains: [
      '园区面积广、出入口多，安防、照明、广播与能源系统独立运行',
      '峰谷电价差大，屋顶光伏与充电负荷缺乏智能协同调度'
    ],
    sols: [
      '实施园区综合安防平台与光储充检微电网协同运营，智能削峰填谷',
      '提供配电改造、设备供货、系统联调与 7×24 运维一站式交付'
    ]
  }
]

export const DEFAULT_NEWS = [
  {
    id: 'n0',
    cat: 'company',
    catLabel: '企业要闻',
    featured: true,
    date: '2026 年度',
    img: '/images/hero-shipyard-day.jpg',
    title: '福建中福云完成天使轮融资，启动国家高新技术企业与专精特新“小巨人”申报',
    summary: '连续中标船政集团、中核集团等央国企重点项目，年均订单产值近亿元，预计未来三年突破 5 亿元。',
    body: [
      '2026 年，福建中福云信息科技有限公司正式完成天使轮融资，并同步启动国家高新技术企业与专精特新“小巨人”企业申报。自 2014 年在福州成立以来，公司已组建约 50 人的全栈自主研发团队（95% 以上本科及以上学历、平均工作经验超 8 年），深耕数字孪生、人工智能、物联网与大数据研发及产业应用。',
      '<blockquote>“服务尽善尽美、技术精益求精”——向国内领先的信息化、数智化整体解决方案提供商稳步迈进。</blockquote>',
      '依托自主研发引擎与全系无标智能硬件，公司已连续中标船政集团、中核集团等大型央国企重点项目，年均订单产值近亿元，预计未来三年突破 5 亿元。本轮融资将重点投向智慧船厂安全管控、智慧工地、智慧养殖场及新能源光储充检核心产品研发与全国规模化交付。'
    ]
  },
  {
    id: 'n1',
    cat: 'product',
    catLabel: '标杆上线',
    featured: false,
    date: '2026 年度',
    img: '/images/mod-positioning-day.jpg',
    title: '福盾智慧船厂安全管控平台在东南造船厂上线运行，打造船政重工体系标杆样板',
    summary: '打通“感知—预警—处置—追溯”全流程闭环，为福建船政重工体系同类船厂规模化复制奠定坚实基础。',
    body: [
      '由中福云自主研发并实施交付的智慧船厂安全管控一体化平台已在福建船政重工下属东南造船厂正式上线运行，成为高危密闭造船场景的标杆布点样板。',
      '平台贯通舱内外人员精准定位、电子围栏越界告警、密闭空间有害气体实时监测、10+ 专属 AI 违章识别与一键应急指挥，实现从“事后处置”向“事前预警、事中管控”跃升。基于东南造船厂的成功验证，方案已具备向船政重工体系及全国同类修造船基地快速复制推广的基础。'
    ]
  },
  {
    id: 'n2',
    cat: 'tech',
    catLabel: '权威认证',
    featured: false,
    date: '2026 年度',
    img: '/images/certs-ip.jpg',
    title: '中福云通过 ISO 四大管理体系及绿色电力、ESG 权威认证，筑牢央国企交付底座',
    summary: '一次性集齐 ISO9001 质量、ISO14001 环境、ISO45001 职业健康安全与 ISO50001 能源体系认证及绿电凭证。',
    body: [
      '2026 年，福建中福云信息科技有限公司顺利通过 ISO9001 质量管理体系、ISO14001 环境管理体系、ISO45001 职业健康安全管理体系与 ISO50001 能源管理体系四大国际标准认证，并取得环境、社会和治理（ESG）认证及绿色电力证书交易凭证。',
      '叠加此前获评的国家级科技型中小企业、十项 AAA 级企业信用荣誉、数十项自主软件著作权及发明专利受理布局，中福云已建立起高标准研发质控、绿色低碳运营与大型央国企合规交付的完整保障体系。'
    ]
  },
  {
    id: 'n3',
    cat: 'product',
    catLabel: '产品创新',
    featured: false,
    date: '2025 年度',
    img: '/images/case-nanping-deer.jpg',
    title: '中福云推出畜牧养鹿智能化管理系统，“1+8+1+1”模式赋能南平鹿场数智升级',
    summary: '从“人盯鹿”迈向“数据管场”，实现鹿群分钟级盘点、健康体征预警、电子耳标全链溯源与圈舍智能环控。',
    body: [
      '针对传统养鹿场管理粗放、疫病被动、放养盲区与溯源缺失四大痛点，中福云推出畜牧养鹿智能化管理系统，以“1 个综合指挥中心 + 8 大业务子系统 + 1 个移动 APP + 1 项云运维”的分层解耦架构，实现从“人盯鹿”到“数据管场”的数字化跨越。',
      '系统配套全系去 LOGO 轻量化防水定位项圈、智能电子耳标及鹿舍环境传感环控终端，在南平生态鹿场落地后显著降低 35% 人工巡栏清点耗时，提升 22% 健康与繁育预警精度，助推特色养鹿产业标准化、规模化与品牌化发展。'
    ]
  },
  {
    id: 'n4',
    cat: 'tech',
    catLabel: '央国企交付',
    featured: false,
    date: '2025 年度',
    img: '/images/biz-water-city.jpg',
    title: '连续中标船政、中核、国网与交通银行重点项目，电力物资业务年营收突破 2000 万',
    summary: '覆盖金融九地市技防、多地智慧水利“四预”、厦门大学物联平台与央企电力物资供应，6 个月交钥匙交付广受赞誉。',
    body: [
      '依托自主可控技术底座与全周期交付实力，中福云在金融、电力能源、政务水利与高等教育多赛道持续收获大型央国企与标杆机构订单：先后高质量交付交通银行福建省九地市营业厅技防工程、多地智慧水利数字孪生流域“四预”平台、厦门大学访客中心物联网平台、福建公安与中国邮政孪生实景分析项目。',
      '同时，公司在电力行业设备物资领域多平台并行运作，深度服务国家电网、中核集团、地铁与华润等大型央企平台，电力物资业务年营业额突破 2000 万元，凭借 6 个月交钥匙上线周期与 7×24 三级运维保障赢得客户长期信赖。'
    ]
  }
]

/** 站点内置精选配图库（public/images） */
export const BUILTIN_MEDIA = [
  { group: '品牌与转化', name: '中福云原版 Logo', url: '/images/logo.png' },
  { group: '品牌与转化', name: '商务顾问微信二维码', url: '/images/wechat-qr.png' },
  { group: '主视觉 Banner', name: 'V2 首页 2.5D 等轴测场景主视觉', url: '/images/hero-v2-25d.jpg' },
  { group: '主视觉 Banner', name: 'V2 首页全景数字孪生主视觉', url: '/images/hero-v2-panorama.jpg' },
  { group: '主视觉 Banner', name: '业务概览 3D 架构 Banner', url: '/images/banner-business.jpg' },
  { group: '主视觉 Banner', name: '产品页主视觉 · 软硬一体全家福', url: '/images/hw-daylight.jpg' },
  { group: '主视觉 Banner', name: '应用场景 3D Banner', url: '/images/banner-solutions.jpg' },
  { group: '主视觉 Banner', name: '案例展示 3D Banner', url: '/images/banner-cases.jpg' },
  { group: '主视觉 Banner', name: '新闻资讯 3D Banner', url: '/images/banner-news.jpg' },
  { group: '主视觉 Banner', name: '关于中福云 3D Banner', url: '/images/banner-about.jpg' },
  { group: '主视觉 Banner', name: '联系我们 3D Banner', url: '/images/banner-contact.jpg' },
  { group: '无标智能硬件', name: '主基站通讯设备（去LOGO）', url: '/images/hw-base-station.jpg' },
  { group: '无标智能硬件', name: '网络中继器（去LOGO）', url: '/images/hw-repeater.jpg' },
  { group: '无标智能硬件', name: '四合一气体检测设备（去LOGO）', url: '/images/hw-gas-detector.jpg' },
  { group: '无标智能硬件', name: '强磁声光告警器（去LOGO）', url: '/images/hw-alarm.jpg' },
  { group: '无标智能硬件', name: 'AOA 高精度定位基站（去LOGO）', url: '/images/hw-aoa-station.jpg' },
  { group: '无标智能硬件', name: '蓝牙定位信标与胸牌（去LOGO）', url: '/images/hw-ble-beacon.jpg' },
  { group: '无标智能硬件', name: '鹿场智能定位项圈与耳标（去LOGO）', url: '/images/hw-deer-collar.jpg' },
  { group: '无标智能硬件', name: '养殖场环境传感与环控终端（去LOGO）', url: '/images/hw-farm-env.jpg' },
  { group: '业务概览 3D C4D 插图', name: '01 软件开发 C4D', url: '/images/biz-c4d-01.jpg' },
  { group: '业务概览 3D C4D 插图', name: '02 硬件开发 C4D', url: '/images/biz-c4d-02.jpg' },
  { group: '业务概览 3D C4D 插图', name: '03 物联网 C4D', url: '/images/biz-c4d-03.jpg' },
  { group: '业务概览 3D C4D 插图', name: '04 人工智能 C4D', url: '/images/biz-c4d-04.jpg' },
  { group: '业务概览 3D C4D 插图', name: '05 智慧船厂 C4D', url: '/images/biz-c4d-05.jpg' },
  { group: '业务概览 3D C4D 插图', name: '06 智慧工地 C4D', url: '/images/biz-c4d-06.jpg' },
  { group: '业务概览 3D C4D 插图', name: '07 智慧养殖场 C4D', url: '/images/biz-c4d-07.jpg' },
  { group: '业务概览 3D C4D 插图', name: '08 光储充检 C4D', url: '/images/biz-c4d-08.jpg' },
  { group: '业务概览 3D C4D 插图', name: '09 数智化转型 C4D', url: '/images/biz-c4d-09.jpg' },
  { group: '3D 场景插图', name: '一张图 01 · 船舱精准定位（浅底）', url: '/images/scene-light-01.jpg' },
  { group: '3D 场景插图', name: '一张图 02 · AI 主动识别（浅底）', url: '/images/scene-light-02.jpg' },
  { group: '3D 场景插图', name: '一张图 03 · 特殊作业四核验（浅底）', url: '/images/scene-light-03.jpg' },
  { group: '3D 场景插图', name: '一张图 04 · 受限空间监护（浅底）', url: '/images/scene-light-04.jpg' },
  { group: '3D 场景插图', name: '一张图 05 · 一键应急疏散（浅底）', url: '/images/scene-light-05.jpg' },
  { group: '3D 场景插图', name: '船舱精准定位三维剖面', url: '/images/illu-positioning.jpg' },
  { group: '行业与案例实景', name: '东南船厂智慧造船实景', url: '/images/hero-shipyard-day.jpg' },
  { group: '行业与案例实景', name: '南平梅花鹿智慧养殖场实景', url: '/images/case-nanping-deer.jpg' },
  { group: '行业与案例实景', name: '船厂定位与作业现场', url: '/images/mod-positioning-day.jpg' },
  { group: '行业与案例实景', name: '密闭舱室受限空间监护', url: '/images/mod-confined-day.jpg' },
  { group: '行业与案例实景', name: '智慧工地综合监管', url: '/images/biz-construction-day.jpg' },
  { group: '行业与案例实景', name: '智慧化工与能源园区', url: '/images/biz-chemical-day.jpg' },
  { group: '行业与案例实景', name: '智慧水利数字孪生流域', url: '/images/biz-water-city.jpg' },
  { group: '行业与案例实景', name: '智慧校园与政企园区', url: '/images/biz-hq-day.jpg' },
  { group: '行业与案例实景', name: '无人机低空经济巡检', url: '/images/biz-low-altitude.jpg' },
  { group: '行业与案例实景', name: '光储充检智慧能源', url: '/images/biz-energy.jpg' },
  { group: '行业与案例实景', name: '政企数智化研发与集成', url: '/images/biz-digital-day.jpg' },
  { group: '资质荣誉', name: 'AAA 信用与绿色低碳认证墙', url: '/images/certs-credit.jpg' },
  { group: '资质荣誉', name: '软件著作权与 ISO9001 认证墙', url: '/images/certs-ip.jpg' }
]
