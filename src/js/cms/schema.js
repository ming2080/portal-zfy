/**
 * 福建中福云官网 · 全站 CMS 栏目与模块声明式蓝图
 */

export const CMS_PAGES = [
  /* =========================================================
     0. 全局品牌与联系信息（全站生效）
     ========================================================= */
  {
    id: 'global',
    name: '全局品牌与联系信息',
    shortName: '全局配置',
    icon: 'globe',
    url: '/index.html',
    desc: '公司 Logo、顶栏标语、联系电话、页脚简介、总部地址与版权信息（修改后全站 11 个页面同步生效）。',
    sections: [
      {
        id: 'global.brand',
        title: '顶栏品牌与热线',
        desc: '控制所有页面顶部导航栏的公司 Logo、副标语及右侧咨询电话。',
        fields: [
          {
            key: 'global.logo',
            label: '公司 Logo（顶栏与页脚同步）',
            type: 'image',
            selector: '.brand-logo, .footer-about .f-logo img',
            attr: 'src',
            all: true,
            defaultValue: '/images/logo.png',
            hint: '建议使用透明底 PNG/SVG 横版 Logo，首页深蓝顶栏与深蓝页脚将自动适配反白。'
          },
          {
            key: 'global.brandSub',
            label: 'Logo 右侧副标语',
            type: 'textarea',
            selector: '.brand .brand-sub',
            attr: 'lines',
            defaultValue: '信息化 · 数智化\n整体解决方案提供商',
            hint: '支持换行，每行自动折行显示。'
          },
          {
            key: 'global.phone',
            label: '商务咨询热线（显示号码）',
            type: 'text',
            selector: '.header-tel, .footer-contact .tel, .cb-phone, .fd-pop-tel b, .qc-tel a, .cta-band a[href^="tel:"]',
            attr: 'phone',
            all: true,
            defaultValue: '139-6090-8352',
            hint: '修改后自动同步顶栏、页脚、悬浮咨询栏及各页转化卡片上的拨号号码。'
          },
          {
            key: 'global.wechatQr',
            label: '商务顾问微信二维码（全站同步）',
            type: 'image',
            selector: '.wechat-qr-img',
            attr: 'src',
            all: true,
            defaultValue: '/images/wechat-qr.png',
            hint: '上传真实企微/微信二维码后，全站页脚、右侧悬浮栏、各页咨询带与联系我们页自动同步替换。'
          },
          {
            key: 'global.headerCtaText',
            label: '顶栏右侧联系按钮文案',
            type: 'text',
            selector: '.nav-contact-btn',
            defaultValue: '联系我们'
          }
        ]
      },
      {
        id: 'global.footer',
        title: '页脚公司信息与版权',
        desc: '展示在全站底部的企业简介、联系人、地址、业务覆盖与备案信息。',
        fields: [
          {
            key: 'global.footerAbout',
            label: '页脚企业简介',
            type: 'textarea',
            selector: '.footer-about p',
            defaultValue: '成立于 2014 年，总部位于福州，国家级科技型中小企业。秉承“服务尽善尽美、技术精益求精”，提供全栈数智化整体解决方案。'
          },
          {
            key: 'global.contactPerson',
            label: '商务咨询抬头',
            type: 'text',
            selector: '.footer-contact > div:nth-of-type(1) span',
            defaultValue: '商务咨询（陈先生）'
          },
          {
            key: 'global.address',
            label: '总部地址',
            type: 'text',
            selector: '.footer-contact > div:nth-of-type(2) b',
            defaultValue: '福建省福州市鼓楼区工业路 568 号武夷星大院 11 号楼 2 层'
          },
          {
            key: 'global.coverage',
            label: '业务覆盖范围',
            type: 'text',
            selector: '.footer-contact > div:nth-of-type(3) b',
            defaultValue: '全国 30 个省市 · 政企与工业全行业'
          },
          {
            key: 'global.copyright',
            label: '底部版权与备案号',
            type: 'text',
            selector: '.footer-bottom > span:first-child',
            defaultValue: '© 2014–2026 福建中福云信息科技有限公司 版权所有 · 闽ICP备2024049617号-1'
          }
        ]
      }
    ]
  },

  /* =========================================================
     1. 网站首页 (index.html)
     ========================================================= */
  {
    id: 'index',
    name: '网站首页（8 大模块一致下拉）',
    shortName: '网站首页',
    icon: 'home',
    url: '/index.html',
    desc: '管理首页全景定位主视觉、“一张图”五大闭环、业务/产品/场景/双旗舰案例及底部联系模块。',
    collections: ['platformSteps'],
    sections: [
      {
        id: 'index.heroV2',
        title: '模块 01 · 首屏核心定位（中英文 Slogan 与 2.5D 主视觉）',
        desc: '控制首页满屏 2.5D 主图、英文品牌标语、中文主 Slogan 与定位副标题。',
        fields: [
          { key: 'index.heroV2.bg', label: '首屏 2.5D 场景化背景图', type: 'image', selector: '#heroV2Bg', attr: 'src', defaultValue: '/images/hero-v2-25d.jpg' },
          { key: 'index.heroV2.kicker', label: '顶部英文品牌标语', type: 'text', selector: '#heroV2Kicker span', defaultValue: 'ZHONGFU CLOUD' },
          { key: 'index.heroV2.title1', label: '中文主 Slogan（第一行）', type: 'text', selector: '#heroV2Title1', defaultValue: '数智赋能产业升级' },
          { key: 'index.heroV2.title2', label: '中文主 Slogan（第二行高亮）', type: 'text', selector: '#heroV2Title2', defaultValue: '科技领航智慧未来' },
          { key: 'index.heroV2.en', label: '英文副 Slogan', type: 'text', selector: '#heroV2En', defaultValue: 'Empowering Industries with Digital Twin & AIoT' },
          { key: 'index.heroV2.sub', label: '中文定位阐释', type: 'textarea', selector: '#heroV2Sub', defaultValue: '自研数字孪生与 AIoT 引擎 · 软硬一体行业数智化方案商' }
        ]
      },
      {
        id: 'index.productsHead',
        title: '模块 03 · 产品中心与“一张图”标题区',
        desc: '具体 5 大场景文案、要点与配图请在下方「安全管控“一张图”五大场景」维护。',
        fields: [
          { key: 'index.prod.title', label: '产品中心主标题', type: 'text', selector: '#sec-products .section-head:first-of-type h2', defaultValue: '三大核心行业产品平台，软硬一体开箱即用' },
          { key: 'index.platform.eyebrow', label: '一张图眉标', type: 'text', selector: '#sec-products .platform-head .eyebrow', defaultValue: '旗舰产品实景交互 · 福盾 SAFEYARD OS' },
          { key: 'index.platform.title', label: '一张图标题', type: 'text', selector: '#sec-products .platform-head h3', defaultValue: '智慧造船厂安全管控“一张图”五大闭环演示' }
        ]
      },
      {
        id: 'index.scenes',
        title: '模块 04 · 四大核心应用场景配图与简介',
        desc: '智慧船厂、智慧工地、智慧养殖场、新能源光储充检 4 张场景卡。',
        fields: [
          { key: 'index.s1.img', label: '场景 1 配图（智慧船厂）', type: 'image', selector: '#sec-scenarios .scene-card:nth-child(1) .thumb img', attr: 'src', defaultValue: '/images/mod-positioning-day.jpg' },
          { key: 'index.s1.title', label: '场景 1 标题', type: 'text', selector: '#sec-scenarios .scene-card:nth-child(1) h3', defaultValue: '智慧船厂' },
          { key: 'index.s2.img', label: '场景 2 配图（智慧工地）', type: 'image', selector: '#sec-scenarios .scene-card:nth-child(2) .thumb img', attr: 'src', defaultValue: '/images/biz-construction-day.jpg' },
          { key: 'index.s2.title', label: '场景 2 标题', type: 'text', selector: '#sec-scenarios .scene-card:nth-child(2) h3', defaultValue: '智慧工地' },
          { key: 'index.s3.img', label: '场景 3 配图（智慧养殖场）', type: 'image', selector: '#sec-scenarios .scene-card:nth-child(3) .thumb img', attr: 'src', defaultValue: '/images/case-nanping-deer.jpg' },
          { key: 'index.s3.title', label: '场景 3 标题', type: 'text', selector: '#sec-scenarios .scene-card:nth-child(3) h3', defaultValue: '智慧养殖场' },
          { key: 'index.s4.img', label: '场景 4 配图（新能源光储充检）', type: 'image', selector: '#sec-scenarios .scene-card:nth-child(4) .thumb img', attr: 'src', defaultValue: '/images/biz-energy.jpg' },
          { key: 'index.s4.title', label: '场景 4 标题', type: 'text', selector: '#sec-scenarios .scene-card:nth-child(4) h3', defaultValue: '新能源光储充检' }
        ]
      }
    ]
  },

  /* =========================================================
     1.5 业务概览 (business.html)
     ========================================================= */
  {
    id: 'business',
    name: '业务概览（九大业务与无标硬件）',
    shortName: '业务概览',
    icon: 'grid',
    url: '/business.html',
    desc: '管理业务概览页 Banner 主视觉、软件底座与 8 款去 LOGO 硬件终端介绍。',
    sections: [
      {
        id: 'business.banner',
        title: '顶部 Banner 主视觉与导语',
        fields: [
          { key: 'business.hero.title', label: '主标题', type: 'text', selector: '.page-hero h1', defaultValue: '全栈数智化业务与技术底座' },
          { key: 'business.hero.lead', label: '导语描述', type: 'textarea', selector: '.page-hero .lead', defaultValue: '围绕“软件开发底座 + 工业/农牧硬件矩阵 + 物联网 + 人工智能”，深度赋能智慧船厂、智慧工地、智慧养殖场与新能源光储充检四大核心场景。' },
          { key: 'business.hero.img', label: '右侧 3D 配图', type: 'image', selector: '.banner-stage .bs-main img', attr: 'src', defaultValue: '/images/banner-business.jpg' }
        ]
      }
    ]
  },

  /* =========================================================
     2. 智慧造船厂安全管控平台 (product.html)
     ========================================================= */
  {
    id: 'product',
    name: '智慧造船厂安全管控平台',
    shortName: '造船厂安全平台',
    icon: 'ship',
    url: '/product.html',
    desc: '核心主打产品页：Banner 主视觉、5 大软件场景、4 款核心硬件实物图、整体解决方案与常见问题。',
    sections: [
      {
        id: 'product.banner',
        title: '顶部 Banner 主视觉与导语',
        fields: [
          { key: 'product.hero.title', label: '主标题', type: 'text', selector: '.page-hero h1', defaultValue: '智慧造船厂安全管控一体化平台' },
          { key: 'product.hero.lead', label: '副标题描述', type: 'textarea', selector: '.page-hero .lead', defaultValue: '福盾 SafeYard OS · 以统一软件中台串联船厂全场景安全业务，软硬一体交钥匙交付。' },
          { key: 'product.hero.img', label: '右侧主视觉配图', type: 'image', selector: '.banner-stage .bs-main img', attr: 'src', defaultValue: '/images/hw-daylight.jpg' },
          { key: 'product.hero.insetImg', label: '右上角三维船舱小图', type: 'image', selector: '.fcard-inset .fi-img img', attr: 'src', defaultValue: '/images/illu-positioning.jpg' }
        ]
      },
      {
        id: 'product.software',
        title: '模块一 · 5 大软件场景文案与配图',
        fields: [
          { key: 'product.sw1.title', label: '场景 01 标题', type: 'text', selector: '#modPanel .mod-pane:nth-child(1) h3', defaultValue: '全钢船舱防串层，厂区全域无缝漫游' },
          { key: 'product.sw1.sub', label: '场景 01 简介', type: 'textarea', selector: '#modPanel .mod-pane:nth-child(1) .sub', defaultValue: '攻克复杂钢结构屏蔽难题，实现船坞、车间、码头与在建舱室全场景统一呈现。' },
          { key: 'product.sw1.img', label: '场景 01 配图', type: 'image', selector: '#modPanel .mod-pane:nth-child(1) .mod-photo img', attr: 'src', defaultValue: '/images/illu-positioning.jpg' },
          { key: 'product.sw2.title', label: '场景 02 标题', type: 'text', selector: '#modPanel .mod-pane:nth-child(2) h3', defaultValue: '受限空间“一舱一档”智能监护' },
          { key: 'product.sw2.sub', label: '场景 02 简介', type: 'textarea', selector: '#modPanel .mod-pane:nth-child(2) .sub', defaultValue: '面向压载舱、货油舱、双层底等密闭舱室，全自动盯防在舱人数与气体安全。' },
          { key: 'product.sw2.img', label: '场景 02 配图', type: 'image', selector: '#modPanel .mod-pane:nth-child(2) .mod-photo img', attr: 'src', defaultValue: '/images/mod-confined-day.jpg' },
          { key: 'product.sw3.title', label: '场景 03 标题', type: 'text', selector: '#modPanel .mod-pane:nth-child(3) h3', defaultValue: 'AI 视觉主动识别（10+ 专属场景）' },
          { key: 'product.sw3.sub', label: '场景 03 简介', type: 'textarea', selector: '#modPanel .mod-pane:nth-child(3) .sub', defaultValue: '平滑利旧厂区既有监控，实现全天候违章自动抓拍与责任人精准闭环。' },
          { key: 'product.sw3.img', label: '场景 03 配图', type: 'image', selector: '#modPanel .mod-pane:nth-child(3) .mod-photo img', attr: 'src', defaultValue: '/images/hero-shipyard-day.jpg' },
          { key: 'product.sw4.title', label: '场景 04 标题', type: 'text', selector: '#modPanel .mod-pane:nth-child(4) h3', defaultValue: '特殊作业“票-人-位-环”四核验' },
          { key: 'product.sw4.sub', label: '场景 04 简介', type: 'textarea', selector: '#modPanel .mod-pane:nth-child(4) .sub', defaultValue: '将动火、受限空间、高处与临电等高危规程转化为系统刚性联锁，全程留痕。' },
          { key: 'product.sw4.img', label: '场景 04 配图', type: 'image', selector: '#modPanel .mod-pane:nth-child(4) .mod-photo img', attr: 'src', defaultValue: '/images/mod-positioning-day.jpg' },
          { key: 'product.sw5.title', label: '场景 05 标题', type: 'text', selector: '#modPanel .mod-pane:nth-child(5) h3', defaultValue: '承包商管控、一键疏散与驾驶舱' },
          { key: 'product.sw5.sub', label: '场景 05 简介', type: 'textarea', selector: '#modPanel .mod-pane:nth-child(5) .sub', defaultValue: '平时统筹外协资质与风险四色图，险情发生时黄金 5 分钟秒级集结清点。' },
          { key: 'product.sw5.img', label: '场景 05 配图', type: 'image', selector: '#modPanel .mod-pane:nth-child(5) .mod-photo img', attr: 'src', defaultValue: '/images/biz-digital-day.jpg' }
        ]
      },
      {
        id: 'product.hardware',
        title: '模块二 · 智能硬件终端矩阵（实物图与介绍）',
        fields: [
          { key: 'product.hw1.img', label: '硬件 1 配图（主基站通讯设备）', type: 'image', selector: '.hw-gallery .hw-card:nth-child(1) .hw-stage img', attr: 'src', defaultValue: '/images/hw-base-station.jpg' },
          { key: 'product.hw1.name', label: '硬件 1 名称', type: 'text', selector: '.hw-gallery .hw-card:nth-child(1) h3', defaultValue: '主基站通讯设备' },
          { key: 'product.hw1.desc', label: '硬件 1 介绍', type: 'textarea', selector: '.hw-gallery .hw-card:nth-child(1) .hw-body p', defaultValue: '船舱与有限空间核心定位网关，工业防水散热机身，强抗全钢屏蔽、防隔舱串层并精准判向。' },
          { key: 'product.hw2.img', label: '硬件 2 配图（网络中继器）', type: 'image', selector: '.hw-gallery .hw-card:nth-child(2) .hw-stage img', attr: 'src', defaultValue: '/images/hw-repeater.jpg' },
          { key: 'product.hw2.name', label: '硬件 2 名称', type: 'text', selector: '.hw-gallery .hw-card:nth-child(2) h3', defaultValue: '网络中继器' },
          { key: 'product.hw2.desc', label: '硬件 2 介绍', type: 'textarea', selector: '.hw-gallery .hw-card:nth-child(2) .hw-body p', defaultValue: '针对深舱、双层底等信号盲区提供稳定无线接力覆盖，免繁琐布线，支持断网本地缓存续传。' },
          { key: 'product.hw3.img', label: '硬件 3 配图（四合一气体检测设备）', type: 'image', selector: '.hw-gallery .hw-card:nth-child(3) .hw-stage img', attr: 'src', defaultValue: '/images/hw-gas-detector.jpg' },
          { key: 'product.hw3.name', label: '硬件 3 名称', type: 'text', selector: '.hw-gallery .hw-card:nth-child(3) h3', defaultValue: '四合一气体检测设备' },
          { key: 'product.hw3.desc', label: '硬件 3 介绍', type: 'textarea', selector: '.hw-gallery .hw-card:nth-child(3) .hw-body p', defaultValue: '工业隔爆设计，在线实时监测多种有害与可燃气体并无线回传，超限前提前预警并联动通风。' },
          { key: 'product.hw4.img', label: '硬件 4 配图（声光告警器）', type: 'image', selector: '.hw-gallery .hw-card:nth-child(4) .hw-stage img', attr: 'src', defaultValue: '/images/hw-alarm.jpg' },
          { key: 'product.hw4.name', label: '硬件 4 名称', type: 'text', selector: '.hw-gallery .hw-card:nth-child(4) h3', defaultValue: '声光告警器' },
          { key: 'product.hw4.desc', label: '硬件 4 介绍', type: 'textarea', selector: '.hw-gallery .hw-card:nth-child(4) .hw-body p', defaultValue: '强磁吸附免打孔快装于舱口与高危区，气体超限或应急疏散时秒级触发高分贝警号与高亮爆闪。' },
          { key: 'product.hwc1.desc', label: '配套终端 · 智能定位安全帽说明', type: 'textarea', selector: '.hw-companion .hw-mini:nth-child(1) span', defaultValue: '轻量化低功耗定位终端（不含摄像头），支持脱帽/跌落监测、SOS 与震动预警。' },
          { key: 'product.hwc2.desc', label: '配套终端 · 定位胸牌/帽扣说明', type: 'textarea', selector: '.hw-companion .hw-mini:nth-child(2) span', defaultValue: '卡片与帽扣形态，便捷适配访客、外协及厂区既有安全帽快速利旧升级。' },
          { key: 'product.hwc3.desc', label: '配套终端 · 智能视觉分析终端说明', type: 'textarea', selector: '.hw-companion .hw-mini:nth-child(3) span', defaultValue: '内置 10+ 船厂专属主动识别场景，利旧既有监控实时抓拍违章并闭环派单。' }
        ]
      },
      {
        id: 'product.solution',
        title: '模块三 · 整体解决方案与底部 CTA',
        fields: [
          { key: 'product.sol.title', label: '方案主标题', type: 'text', selector: '#solution h2', defaultValue: '软件 + 硬件 + 工程交付，一站式交钥匙落地' },
          { key: 'product.sol.img', label: '方案左侧主配图', type: 'image', selector: '#solution .sol-media img', attr: 'src', defaultValue: '/images/mod-positioning-day.jpg' },
          { key: 'product.cta.title', label: '底部 CTA 标题', type: 'text', selector: '.cta-band h2', defaultValue: '预约福盾 SafeYard OS 实景演示与现场勘测' },
          { key: 'product.cta.desc', label: '底部 CTA 副标题', type: 'text', selector: '.cta-band p', defaultValue: '免费获取针对您船厂工况的软硬件配置清单与整体建设方案。' }
        ]
      }
    ]
  },

  /* =========================================================
     3. AIoT 实时数字孪生 (product-aiot.html)
     ========================================================= */
  {
    id: 'product-aiot',
    name: 'AIoT 实时数字孪生',
    shortName: 'AIoT 数字孪生',
    icon: 'cube',
    url: '/product-aiot.html',
    desc: '管理 AIoT 实时数字孪生专页的 Banner、智慧水利四预与校园园区应用场景图文。',
    sections: [
      {
        id: 'aiot.banner',
        title: '顶部 Banner 与核心导语',
        fields: [
          { key: 'aiot.hero.title', label: '页面主标题', type: 'text', selector: '.page-hero h1', defaultValue: 'AIoT 实时数字孪生平台' },
          { key: 'aiot.hero.lead', label: '页面导语', type: 'textarea', selector: '.page-hero .lead', defaultValue: '融合三维实景、实时视频与物联感知，实现虚实同步的时空态势感知与科学决策。' },
          { key: 'aiot.hero.img', label: 'Banner 右侧配图', type: 'image', selector: '.page-hero .ph-img img', attr: 'src', defaultValue: '/images/biz-water-city.jpg' }
        ]
      },
      {
        id: 'aiot.apps',
        title: '典型应用场景（智慧水利 / 智慧校园）',
        fields: [
          { key: 'aiot.app1.img', label: '应用 01 配图（孪生流域四预）', type: 'image', selector: 'main > section.sol:nth-of-type(3) .sol-media img', attr: 'src', defaultValue: '/images/biz-water-city.jpg' },
          { key: 'aiot.app1.title', label: '应用 01 标题', type: 'text', selector: 'main > section.sol:nth-of-type(3) h2', defaultValue: '数字孪生流域“四预”管理平台' },
          { key: 'aiot.app1.lead', label: '应用 01 导语', type: 'textarea', selector: 'main > section.sol:nth-of-type(3) .lead', defaultValue: '已落地某流域多地水利部门，助力水资源预警调度与防汛科学决策。' },
          { key: 'aiot.app2.img', label: '应用 02 配图（智慧校园园区）', type: 'image', selector: 'main > section.sol:nth-of-type(4) .sol-media img', attr: 'src', defaultValue: '/images/biz-hq-day.jpg' },
          { key: 'aiot.app2.title', label: '应用 02 标题', type: 'text', selector: 'main > section.sol:nth-of-type(4) h2', defaultValue: '校园与园区综合态势“一张图”' },
          { key: 'aiot.app2.lead', label: '应用 02 导语', type: 'textarea', selector: 'main > section.sol:nth-of-type(4) .lead', defaultValue: '落地某高校演武运动场访客中心及地下科研配套项目，统管人、车、物全要素。' }
        ]
      }
    ]
  },

  /* =========================================================
     4. 无人机低空经济 (product-drone.html)
     ========================================================= */
  {
    id: 'product-drone',
    name: '无人机低空经济',
    shortName: '无人机低空经济',
    icon: 'drone',
    url: '/product-drone.html',
    desc: '管理无人机低空经济数字化专页的 Banner、核心平台能力配图与应用场景。',
    sections: [
      {
        id: 'drone.banner',
        title: '顶部 Banner 与核心能力',
        fields: [
          { key: 'drone.hero.title', label: '页面主标题', type: 'text', selector: '.page-hero h1', defaultValue: '无人机低空经济数字化平台' },
          { key: 'drone.hero.lead', label: '页面导语', type: 'textarea', selector: '.page-hero .lead', defaultValue: '融合低空集群调度与 AI 智能巡检，构建“天空地”一体化低空应用体系。' },
          { key: 'drone.hero.img', label: 'Banner 右侧配图', type: 'image', selector: '.page-hero .ph-img img', attr: 'src', defaultValue: '/images/biz-low-altitude.jpg' },
          { key: 'drone.sec.title', label: '核心平台能力标题', type: 'text', selector: 'main > section:nth-of-type(2) h2', defaultValue: '云端低空管控，替代高危人工作业' },
          { key: 'drone.sec.img', label: '核心平台能力配图', type: 'image', selector: '.sol-media img', attr: 'src', defaultValue: '/images/biz-low-altitude.jpg' }
        ]
      }
    ]
  },

  /* =========================================================
     5. 光储充检一体化 (product-energy.html)
     ========================================================= */
  {
    id: 'product-energy',
    name: '光储充检一体化',
    shortName: '光储充检能源',
    icon: 'bolt',
    url: '/product-energy.html',
    desc: '管理光储充检智能管理一体化专页的 Banner、四位一体能源闭环图文与配图。',
    sections: [
      {
        id: 'energy.banner',
        title: '顶部 Banner 与能源闭环',
        fields: [
          { key: 'energy.hero.title', label: '页面主标题', type: 'text', selector: '.page-hero h1', defaultValue: '光储充检智能管理一体化' },
          { key: 'energy.hero.lead', label: '页面导语', type: 'textarea', selector: '.page-hero .lead', defaultValue: '融合光伏、储能、充电与电池安全检测，实现绿电高效消纳与场站降本增效闭环。' },
          { key: 'energy.hero.img', label: 'Banner 右侧配图', type: 'image', selector: '.page-hero .ph-img img', attr: 'src', defaultValue: '/images/biz-energy.jpg' },
          { key: 'energy.sec.title', label: '核心能力主标题', type: 'text', selector: 'main > section:nth-of-type(2) h2', defaultValue: '智能能源调度与电池安全检测双轮驱动' },
          { key: 'energy.sec.img', label: '核心能力配图', type: 'image', selector: '.sol-media img', attr: 'src', defaultValue: '/images/biz-energy.jpg' }
        ]
      }
    ]
  },

  /* =========================================================
     6. 数智转型与系统集成 (product-digital.html)
     ========================================================= */
  {
    id: 'product-digital',
    name: '数智转型与系统集成',
    shortName: '数智转型集成',
    icon: 'code',
    url: '/product-digital.html',
    desc: '管理数智化升级转型与系统集成专页的 Banner、四大核心服务能力与配图。',
    sections: [
      {
        id: 'digital.banner',
        title: '顶部 Banner 与核心服务',
        fields: [
          { key: 'digital.hero.title', label: '页面主标题', type: 'text', selector: '.page-hero h1', defaultValue: '数智化升级转型与系统集成' },
          { key: 'digital.hero.lead', label: '页面导语', type: 'textarea', selector: '.page-hero .lead', defaultValue: '十二年政企信息化沉淀，集敏捷研发、智能化集成、电力施工与全周期运维于一体。' },
          { key: 'digital.hero.img', label: 'Banner 右侧配图', type: 'image', selector: '.page-hero .ph-img img', attr: 'src', defaultValue: '/images/biz-digital-day.jpg' },
          { key: 'digital.sec.title', label: '核心服务主标题', type: 'text', selector: 'main > section:nth-of-type(2) h2', defaultValue: '从弱电施工到业务系统全栈覆盖' },
          { key: 'digital.sec.img', label: '核心服务配图', type: 'image', selector: '.sol-media img', attr: 'src', defaultValue: '/images/biz-digital-day.jpg' }
        ]
      }
    ]
  },

  /* =========================================================
     7. 行业解决方案 (solutions.html)
     ========================================================= */
  {
    id: 'solutions',
    name: '行业解决方案',
    shortName: '行业方案',
    icon: 'layers',
    url: '/solutions.html',
    desc: '管理行业方案页顶部 3D Banner，以及造船厂、工地、化工、牧场、政企园区五大行业方案图文与配图。',
    sections: [
      {
        id: 'solutions.banner',
        title: '顶部 Banner 与 3D 配图',
        fields: [
          { key: 'sol.hero.title', label: '主标题', type: 'text', selector: '.page-hero h1', defaultValue: '五大垂直行业数智化方案' },
          { key: 'sol.hero.lead', label: '副标题', type: 'textarea', selector: '.page-hero .lead', defaultValue: '一套自研安全与数字孪生中台，深度适配工业安全、现代农牧与政企园区。' },
          { key: 'sol.hero.img', label: '右侧 3D Banner 配图', type: 'image', selector: '.banner-stage .bs-main img', attr: 'src', defaultValue: '/images/banner-solutions.jpg' }
        ]
      },
      {
        id: 'solutions.shipyard',
        title: '01 · 智慧造船厂安全管控方案',
        fields: [
          { key: 'sol.ship.img', label: '场景主配图', type: 'image', selector: '#shipyard .sol-media img', attr: 'src', defaultValue: '/images/hero-shipyard-day.jpg' },
          { key: 'sol.ship.title', label: '方案标题', type: 'text', selector: '#shipyard h2', defaultValue: '智慧造船厂安全管控方案' },
          { key: 'sol.ship.lead', label: '方案导语', type: 'textarea', selector: '#shipyard .lead', defaultValue: '打通船坞、车间、码头与在建舱室全要素安全监管，护航修造船本质安全。' }
        ]
      },
      {
        id: 'solutions.construction',
        title: '02 · 智慧工地综合监管方案',
        fields: [
          { key: 'sol.con.img', label: '场景主配图', type: 'image', selector: '#construction .sol-media img', attr: 'src', defaultValue: '/images/biz-construction-day.jpg' },
          { key: 'sol.con.title', label: '方案标题', type: 'text', selector: '#construction h2', defaultValue: '智慧工地综合监管方案' },
          { key: 'sol.con.lead', label: '方案导语', type: 'textarea', selector: '#construction .lead', defaultValue: '一屏统筹劳务实名、特种机械、危大工程与绿色施工，直连监管平台。' }
        ]
      },
      {
        id: 'solutions.chemical',
        title: '03 · 智慧化工安全风险管控方案',
        fields: [
          { key: 'sol.chem.img', label: '场景主配图', type: 'image', selector: '#chemical .sol-media img', attr: 'src', defaultValue: '/images/biz-chemical-day.jpg' },
          { key: 'sol.chem.title', label: '方案标题', type: 'text', selector: '#chemical h2', defaultValue: '智慧化工安全风险管控方案' },
          { key: 'sol.chem.lead', label: '方案导语', type: 'textarea', selector: '#chemical .lead', defaultValue: '落实危化安全生产数字化标准，构建园区与企业双重预防闭环。' }
        ]
      },
      {
        id: 'solutions.ranch',
        title: '04 · 智能牧场数字化管理方案',
        fields: [
          { key: 'sol.ranch.img', label: '场景主配图', type: 'image', selector: '#ranch .sol-media img', attr: 'src', defaultValue: '/images/biz-ranch-day.jpg' },
          { key: 'sol.ranch.title', label: '方案标题', type: 'text', selector: '#ranch h2', defaultValue: '智能牧场数字化管理方案' },
          { key: 'sol.ranch.lead', label: '方案导语', type: 'textarea', selector: '#ranch .lead', defaultValue: '将智能物联、AI 视觉与低空巡护引入规模化牧场，实现精细化养管。' }
        ]
      },
      {
        id: 'solutions.gov',
        title: '05 · 水利、校园与能源园区方案',
        fields: [
          { key: 'sol.gov.img', label: '场景主配图', type: 'image', selector: '#gov .sol-media img', attr: 'src', defaultValue: '/images/biz-water-city.jpg' },
          { key: 'sol.gov.title', label: '方案标题', type: 'text', selector: '#gov h2', defaultValue: '水利、校园与能源园区方案' },
          { key: 'sol.gov.lead', label: '方案导语', type: 'textarea', selector: '#gov .lead', defaultValue: '依托十余年政企交付沉淀，提供数字孪生、安防物联与光储充检整体方案。' }
        ]
      }
    ]
  },

  /* =========================================================
     8. 成功案例 (cases.html)
     ========================================================= */
  {
    id: 'cases',
    name: '成功案例管理',
    shortName: '成功案例',
    icon: 'trophy',
    url: '/cases.html',
    desc: '管理成功案例页 Banner 配图，并支持动态新增、编辑、设标杆、排序与删除任意标杆案例。',
    collections: ['cases'],
    sections: [
      {
        id: 'cases.banner',
        title: '顶部 Banner 与 3D 配图',
        fields: [
          { key: 'cases.hero.title', label: '主标题', type: 'text', selector: '.page-hero h1', defaultValue: '真实交付与标杆案例' },
          { key: 'cases.hero.lead', label: '副标题', type: 'textarea', selector: '.page-hero .lead', defaultValue: '深耕全国 30 省市，服务船舶海工、水利、高校、能源园区与现代农牧龙头客户。' },
          { key: 'cases.hero.img', label: '右侧 3D Banner 配图', type: 'image', selector: '.banner-stage .bs-main img', attr: 'src', defaultValue: '/images/banner-cases.jpg' }
        ]
      }
    ]
  },

  /* =========================================================
     9. 新闻动态 (news.html)
     ========================================================= */
  {
    id: 'news',
    name: '新闻动态管理',
    shortName: '新闻动态',
    icon: 'news',
    url: '/news.html',
    desc: '管理新闻动态页 Banner 配图，并支持动态发布新文章、设头条、编辑正文配图与删除动态。',
    collections: ['news'],
    sections: [
      {
        id: 'news.banner',
        title: '顶部 Banner 与 3D 配图',
        fields: [
          { key: 'news.hero.title', label: '主标题', type: 'text', selector: '.page-hero h1', defaultValue: '企业动态与行业洞察' },
          { key: 'news.hero.lead', label: '副标题', type: 'textarea', selector: '.page-hero .lead', defaultValue: '聚焦中福云发展里程碑、产品发布与工业数智化标杆实践。' },
          { key: 'news.hero.img', label: '右侧 3D Banner 配图', type: 'image', selector: '.banner-stage .bs-main img', attr: 'src', defaultValue: '/images/banner-news.jpg' }
        ]
      }
    ]
  },

  /* =========================================================
     10. 关于我们 (about.html)
     ========================================================= */
  {
    id: 'about',
    name: '关于我们',
    shortName: '关于我们',
    icon: 'building',
    url: '/about.html',
    desc: '管理公司介绍、企业文化、发展历程、荣誉资质证书墙、ESG 链接与招贤纳士岗位。',
    sections: [
      {
        id: 'about.banner',
        title: '顶部 Banner 与核心概况',
        fields: [
          { key: 'about.hero.title', label: '公司全称标题', type: 'text', selector: '.page-hero h1', defaultValue: '福建中福云信息科技有限公司' },
          { key: 'about.hero.lead', label: '一句话简介', type: 'textarea', selector: '.page-hero .lead', defaultValue: '始于 2014 年福州，国家级科技型中小企业，专注全栈信息化与数智化整体解决方案。' },
          { key: 'about.hero.img', label: '右侧 3D Banner 配图', type: 'image', selector: '.banner-stage .bs-main img', attr: 'src', defaultValue: '/images/banner-about.jpg' }
        ]
      },
      {
        id: 'about.profile',
        title: '企业简介与展示配图',
        fields: [
          { key: 'about.prof.title', label: '简介主标题', type: 'text', selector: '#profile h2', defaultValue: '软硬一体 · 全栈数智化服务商' },
          { key: 'about.prof.lead', label: '简介正文', type: 'textarea', selector: '#profile .lead', defaultValue: '中福云依托自研数字孪生与智能物联中台，深度服务政企、制造、能源、金融、教育医疗与现代农牧行业。' },
          { key: 'about.prof.img', label: '企业实力配图', type: 'image', selector: '#profile .sol-media img', attr: 'src', defaultValue: '/images/biz-digital-day.jpg' }
        ]
      },
      {
        id: 'about.honors',
        title: '荣誉资质证书墙与 ESG 报告',
        fields: [
          { key: 'about.honor.esgUrl', label: 'ESG 报告 PDF 下载链接', type: 'link', selector: '#honors .section-head a.btn', attr: 'href', defaultValue: 'https://zhongfycn.oss-cn-shanghai.aliyuncs.com/official/esg-2025.pdf' },
          { key: 'about.honor.img1', label: '资质证书墙 1（AAA 信用认证）', type: 'image', selector: '#honors .grid-2 figure:nth-child(1) img', attr: 'src', defaultValue: '/images/certs-credit.jpg' },
          { key: 'about.honor.cap1', label: '资质证书墙 1 说明', type: 'text', selector: '#honors .grid-2 figure:nth-child(1) figcaption', defaultValue: 'AAA 级信用企业 · 诚信供应商 · 绿色低碳诚信企业 · 碳中和承诺示范单位' },
          { key: 'about.honor.img2', label: '资质证书墙 2（软著与 ISO9001）', type: 'image', selector: '#honors .grid-2 figure:nth-child(2) img', attr: 'src', defaultValue: '/images/certs-ip.jpg' },
          { key: 'about.honor.cap2', label: '资质证书墙 2 说明', type: 'text', selector: '#honors .grid-2 figure:nth-child(2) figcaption', defaultValue: '数十项自主软件著作权 · ISO-9001:2015 质量体系认证 · 中福云 ESG 报告' }
        ]
      },
      {
        id: 'about.careers',
        title: '招贤纳士岗位信息',
        fields: [
          { key: 'about.careers.lead', label: '招聘联系提示', type: 'text', selector: '#careers .section-head .lead', defaultValue: '地点：福州市鼓楼区 · 咨询致电 139-6090-8352（陈先生）' },
          { key: 'about.job1.title', label: '岗位 1 名称', type: 'text', selector: '#careers .job-card:nth-child(1) h3', defaultValue: '项目经理' },
          { key: 'about.job1.salary', label: '岗位 1 薪资', type: 'text', selector: '#careers .job-card:nth-child(1) .salary', defaultValue: '月薪面议' },
          { key: 'about.job2.title', label: '岗位 2 名称', type: 'text', selector: '#careers .job-card:nth-child(2) h3', defaultValue: '解决方案经理' },
          { key: 'about.job2.salary', label: '岗位 2 薪资', type: 'text', selector: '#careers .job-card:nth-child(2) .salary', defaultValue: '月薪面议' }
        ]
      }
    ]
  },

  /* =========================================================
     11. 联系我们 (contact.html)
     ========================================================= */
  {
    id: 'contact',
    name: '联系我们',
    shortName: '联系我们',
    icon: 'phone',
    url: '/contact.html',
    desc: '管理联系我们页顶部 3D Banner、直连信息卡与在线预约引导文案。',
    sections: [
      {
        id: 'contact.banner',
        title: '顶部 Banner 与 3D 配图',
        fields: [
          { key: 'contact.hero.title', label: '主标题', type: 'text', selector: '.page-hero h1', defaultValue: '与中福云专家团队直连' },
          { key: 'contact.hero.lead', label: '副标题', type: 'textarea', selector: '.page-hero .lead', defaultValue: '预约产品实景演示、获取行业方案或商务合作，2 小时内专属顾问响应。' },
          { key: 'contact.hero.img', label: '右侧 3D Banner 配图', type: 'image', selector: '.banner-stage .bs-main img', attr: 'src', defaultValue: '/images/banner-contact.jpg' }
        ]
      },
      {
        id: 'contact.info',
        title: '直连方式与表单引导',
        fields: [
          { key: 'contact.company', label: '公司名称标题', type: 'text', selector: '.contact-grid h2', defaultValue: '福建中福云信息科技有限公司' },
          { key: 'contact.phoneLabel', label: '电话卡片抬头', type: 'text', selector: '.contact-grid .ci-card:nth-of-type(1) span', defaultValue: '商务与方案咨询（陈先生）' },
          { key: 'contact.phoneVal', label: '联系电话显示', type: 'text', selector: '.contact-grid .ci-card:nth-of-type(1) b', defaultValue: '139-6090-8352' },
          { key: 'contact.addrVal', label: '总部地址显示', type: 'text', selector: '.contact-grid .ci-card:nth-of-type(2) b', defaultValue: '福建省福州市鼓楼区工业路 568 号武夷星大院 11 号楼 2 层' },
          { key: 'contact.covVal', label: '业务覆盖显示', type: 'text', selector: '.contact-grid .ci-card:nth-of-type(3) b', defaultValue: '立足福建 · 服务全国 30 个省市' },
          { key: 'contact.formTitle', label: '预约表单标题', type: 'text', selector: '#formCard h3', defaultValue: '预约产品演示 / 获取定制方案' },
          { key: 'contact.formSub', label: '预约表单说明', type: 'text', selector: '#formCard > p', defaultValue: '提交需求后，行业解决方案经理将在 2 小时内联系您。' }
        ]
      }
    ]
  }
]

export function getPageSchema(pageId) {
  return CMS_PAGES.find((p) => p.id === pageId) || null
}

/** 路由 pathname 映射到 schema pageId */
export function resolveCurrentPageId(pathname = window.location.pathname) {
  const clean = pathname.replace(/\/+$/, '') || '/index.html'
  const base = clean.split('/').pop() || 'index.html'
  const slug = base.replace(/\.html$/i, '') || 'index'
  if (CMS_PAGES.some((p) => p.id === slug)) return slug
  return 'index'
}
