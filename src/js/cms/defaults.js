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
    id: 'c0',
    cat: 'shipyard',
    featured: true,
    img: '/images/hero-shipyard-day.jpg',
    tag: '核心标杆 · 智慧造船厂',
    tags: ['智慧造船厂', '数字孪生', '安全管控一体化'],
    title: '华东某大型船舶制造集团 · 全厂区安全管控一体化平台',
    summary: '全钢船舱精准定位与厂区全域覆盖，贯通作业票四核验、受限空间监护与 10+ AI 主动识别。',
    desc: '覆盖 3 座干船坞、12 座分段制造车间与 18 艘在建大型船舶，基于福盾 SafeYard OS 实现全厂人、机、环、船、作业全要素可视化闭环管控。',
    metrics: [['120万㎡', '数字孪生覆盖面积'], ['15,000+', '实时定位在网人数'], ['-71%', '现场违章同比下降']],
    pains: [
      '原有定位、视频、门禁与作业票系统割裂，告警难以闭环',
      '全钢船舱屏蔽严重，传统方案易漂移串层',
      '高危纸质作业票量大，监护人离岗难以及时发现'
    ],
    sols: [
      '部署全钢船舱防串层精准定位与厂区全域覆盖体系，单终端无缝漫游',
      '落地“票-人-位-环”四核验电子作业票，监护人离岗自动暂停作业',
      '平滑利旧现场监控实现违章主动识别，自动匹配责任人限期闭环'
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
    title: '某大学演武运动场访客中心物联网平台项目',
    summary: '覆盖访客中心、地下科研配套与车库，统建四大运维与安全调度底座。',
    desc: '作为某高校演武运动场改造核心智能化项目，全面覆盖访客中心入口、地下科研服务配套及车库等重点区域。',
    metrics: [['4 大平台', '物联/运维/服务/安全'], ['统一管控', '人 · 车 · 物全覆盖'], ['7×24h', '稳定运行保障']],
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
    tag: '能源园区',
    tags: ['能源园区', '智能化安防', '系统集成'],
    title: '某能源企业大型园区景观工程智能化项目',
    summary: '集成监控、智能照明、广播、门禁与车辆管理，构建园区统一安防体系。',
    desc: '针对大型能源企业总部及园区环境特点，承建园区统一安防管理平台与智能化工程集成，打造高可靠安全底座。',
    metrics: [['5 大领域', '监控/照明/广播/门禁/车辆'], ['统一平台', '集中可视化管控'], ['交钥匙', '设计施工运维一体']],
    pains: [
      '园区面积广、出入口多，安防、照明、广播与车辆系统独立运行',
      '夜间照明能耗高，人工巡检与应急联动效率不足'
    ],
    sols: [
      '实施园区综合安防管理平台，无缝联动监控、门禁、车辆与广播',
      '引入智能照明策略与异常联动，全面提升园区安全等级与管理效率'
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
    summary: '密闭舱室精准定员、有害气体趋势预警与风机联动，实现密闭作业零事故。',
    desc: '面向修船压载舱、货油舱涂装除锈等高危密闭作业，提供 30 分钟快速布防的便携式舱室安全监护方案。',
    metrics: [['216 舱', '并发在线监护'], ['0 事故', '窒息中毒零发生'], ['秒级', '超限自动联动']],
    pains: [
      '手工登记进出舱室人员易错漏，险情发生时难确认滞留人数',
      '传统气体检测无法远程预警，难以及时联动通风与撤人'
    ],
    sols: [
      '舱口精准定员核验进出方向与实时在舱人数，全程零错漏',
      '工业防爆气体监测实时回传，超限前 3–5 分钟预警并联动风机'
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
    summary: '集成劳务实名、危大工程监测、重大危险源预警与特殊作业全闭环。',
    desc: '融合劳务实名、深基坑高支模监测及危化重大危险源监管，助力建筑施工与化工园区全面数字化升级。',
    metrics: [['-65%', '违章作业同比下降'], ['100%', '劳务实名在场率'], ['1,800+', '在线物联监测点']],
    pains: [
      '多方分包与高危机械交叉作业多，人工监管难全天候覆盖',
      '危化重大危险源与八大特殊作业合规监管与台账压力大'
    ],
    sols: [
      '统一部署实名核验、危大工程在线监测与 10+ 场景 AI 主动巡检',
      '全面落地高危特殊作业电子化闭环与风险四色图双重预防机制'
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
    summary: '牛只视觉识别、健康繁育预警、圈舍自动环控与低空无人机巡牧。',
    desc: '将智能物联与 AI 识别能力延伸至现代规模化牧场，实现牛只健康繁育监测、智能环控与生物安全全链路数字化。',
    metrics: [['12,000 头', '在线监测规模'], ['+18%', '繁育受胎率提升'], ['-30%', '人工巡栏成本降低']],
    pains: [
      '万头牧场人工查情漏检率高，夏季高温易造成产奶量下滑',
      '外来车辆消杀难留痕，广袤草场人工巡护成本高'
    ],
    sols: [
      '通道 AI 视觉个体识别 + 全天候健康繁育监测精准捕捉配种窗口',
      '圈舍温湿自动联动通风喷淋 + 低空巡牧与车辆消杀全程溯源'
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
    summary: '本轮资金将重点投向智慧船厂安全管控平台、实景数字孪生与多行业智能应用研发。',
    body: [
      '福建中福云信息科技有限公司正式宣布于 2026 年完成天使轮融资。自 2014 年在福州成立以来，中福云深耕政企信息化与数字孪生领域，2025 年获评国家级科技型中小企业，业务覆盖全国 30 个省市。',
      '<blockquote>“服务尽善尽美、技术精益求精”——向国内领先的信息化、数智化整体解决方案提供商稳步迈进。</blockquote>',
      '本轮融资将重点投向三大方向：第一，持续升级旗舰产品「福盾 SafeYard OS 智慧造船厂安全管控一体化平台」，深化全钢船舱精准定位、特殊作业“四核验”与 10+ 场景 AI 主动预警能力；第二，增强实景数字孪生底座在水利、校园、工地、化工与智能牧场等行业的快速交付能力；第三，拓展低空经济智能巡检与光储充检智慧能源生态。'
    ]
  },
  {
    id: 'n1',
    cat: 'product',
    catLabel: '产品发布',
    featured: false,
    date: '2025.12.08',
    img: '/images/biz-low-altitude.jpg',
    title: '中福云发布 AIoT 数字孪生、无人机低空经济与光储充检核心产品矩阵',
    summary: '覆盖流域四预、低空集群智能巡检与光储充检一体化运营。',
    body: [
      '结合多年大型政企项目实践，中福云正式发布新一轮全栈产品矩阵：涵盖 AIoT 实时数字孪生、无人机低空经济应用、光储充检智能管理一体化及企业数智化转型服务。',
      '在低空经济领域，平台构建“天空地”一体化巡检与集群调度体系，缺陷识别准确率超 95%，巡检效率提升 20 倍；在智慧能源领域，光储充检平台助力园区与超充场站降低运营成本 15%–20%，同步提供电池安全健康检测与全周期电力配套保障。'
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
      '为助力政府水利部门推进智慧水利建设，中福云自研数字孪生流域“四预”管理平台已正式落地某流域多地水利部门开展水资源预警调度。',
      '平台融合流域实景三维与水文监测数据，构建孪生水利一张图，全面支撑“预报、预警、预演、预案”业务闭环，助力决策者精准洞察水情趋势并科学评估调度方案。'
    ]
  },
  {
    id: 'n4',
    cat: 'tech',
    catLabel: '行业洞察',
    featured: false,
    date: '2025.09.04',
    img: '/images/illu-positioning.jpg',
    title: '实践洞察：大型造船厂如何实现全钢密闭舱室精准定员与风险前置预警？',
    summary: '从“事后追溯”迈向“事前预警、事中联锁”的船厂安全治理闭环。',
    body: [
      '大型船舶密闭舱室钢结构屏蔽强、作业交叉复杂，传统单一监管方式往往存在定位漂移串层、人工登记易错漏、现场险情响应滞后等痛点。',
      '中福云结合一线船厂真实工况，以「福盾 SafeYard OS」统一软件中台为核心，打通舱室抗屏蔽精准定员、厂区全域无缝覆盖、有害气体超限前 3–5 分钟趋势预警及“票-人-位-环”作业四核验，实现异常秒级联动通风、声光告警与快速撤离，助力船企构建本质安全防线。'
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
      '福建中福云信息科技有限公司顺利通过 ISO-9001:2015 质量管理体系认证，并获评国家级科技型中小企业，同时正式对外发布企业环境、社会和治理（ESG）报告。',
      '十余年来，中福云已积累数十项自主软件著作权，获评 AAA 级信用企业、诚信供应商与碳中和承诺示范单位，建立了规范严谨的研发与工程交付质控体系。'
    ]
  },
  {
    id: 'n5',
    cat: 'tech',
    catLabel: '行业洞察',
    featured: false,
    date: '2024.11.29',
    img: '/images/biz-energy.jpg',
    title: '获评 AAA 级信用企业及碳中和承诺示范单位，深化光储充检绿电布局',
    summary: '深化园区光储充检微电网与电池安全检测布局。',
    body: [
      '中福云顺利获评企业信用评价 AAA 级信用企业、绿色低碳诚信企业及碳中和承诺示范单位等权威认证。',
      '依托智能能源调度与电力工程配套优势，中福云持续深耕“光伏+储能+充电+检测”一体化智慧微电网建设，帮助商业园区与公共充电场站高效消纳绿电、降低运营成本，助力双碳目标落地。'
    ]
  }
]

/** 站点内置精选配图库（public/images） */
export const BUILTIN_MEDIA = [
  { group: '品牌标识', name: '中福云原版 Logo', url: '/images/logo.png' },
  { group: '主视觉 Banner', name: '首页 Slide01 · 船舱精准定位 3D', url: '/images/hero-ship-dark.jpg' },
  { group: '主视觉 Banner', name: '首页 Slide02 · 全厂三维实景孪生', url: '/images/hero-slide-bim.jpg' },
  { group: '主视觉 Banner', name: '首页 Slide03 · 有限空间管控联动', url: '/images/scene-twin-04.jpg' },
  { group: '主视觉 Banner', name: '首页 Slide04 · 工业安全终端矩阵', url: '/images/hero-slide-hardware.jpg' },
  { group: '主视觉 Banner', name: '产品页主视觉 · 软硬一体全家福', url: '/images/hw-daylight.jpg' },
  { group: '主视觉 Banner', name: '行业方案 3D Banner', url: '/images/banner-solutions.jpg' },
  { group: '主视觉 Banner', name: '成功案例 3D Banner', url: '/images/banner-cases.jpg' },
  { group: '主视觉 Banner', name: '新闻动态 3D Banner', url: '/images/banner-news.jpg' },
  { group: '主视觉 Banner', name: '关于我们 3D Banner', url: '/images/banner-about.jpg' },
  { group: '主视觉 Banner', name: '联系我们 3D Banner', url: '/images/banner-contact.jpg' },
  { group: '3D 场景插图', name: '一张图 01 · 船舱精准定位（浅底）', url: '/images/scene-light-01.jpg' },
  { group: '3D 场景插图', name: '一张图 02 · AI 主动识别（浅底）', url: '/images/scene-light-02.jpg' },
  { group: '3D 场景插图', name: '一张图 03 · 特殊作业四核验（浅底）', url: '/images/scene-light-03.jpg' },
  { group: '3D 场景插图', name: '一张图 04 · 受限空间监护（浅底）', url: '/images/scene-light-04.jpg' },
  { group: '3D 场景插图', name: '一张图 05 · 一键应急疏散（浅底）', url: '/images/scene-light-05.jpg' },
  { group: '3D 场景插图', name: '船舱精准定位三维剖面', url: '/images/illu-positioning.jpg' },
  { group: '智能硬件', name: '主基站通讯设备', url: '/images/hw-base-station.jpg' },
  { group: '智能硬件', name: '网络中继器', url: '/images/hw-repeater.jpg' },
  { group: '智能硬件', name: '四合一气体检测设备', url: '/images/hw-gas-detector.jpg' },
  { group: '智能硬件', name: '声光告警器', url: '/images/hw-alarm.jpg' },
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
