/**
 * 福建中福云官网 · 全站 CMS 栏目与模块声明式蓝图（V2 完整同步版）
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
    desc: '公司 Logo、顶栏标语、联系电话、商务微信二维码、页脚简介与版权信息（修改后全站 12 个页面同步生效）。',
    sections: [
      {
        id: 'global.brand',
        title: '顶栏品牌、热线与商务微信二维码',
        desc: '控制所有页面顶部导航栏的公司 Logo、副标语、咨询热线与全站微信二维码。',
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
            defaultValue: '数字孪生 · AIoT\n行业数智化方案商',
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
            hint: '修改后自动同步顶栏、页脚、右侧悬浮栏及各页转化带上的拨号号码。'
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
        desc: '展示在全站底部的企业简介、联系人、总部地址、扫码引导与备案信息。',
        fields: [
          {
            key: 'global.footerAbout',
            label: '页脚企业简介',
            type: 'textarea',
            selector: '.footer-about p',
            defaultValue: '成立于 2014 年，总部位于福州，国家级科技型中小企业。以自研数字孪生与 AIoT 引擎为核心，为工业与政企客户提供软硬一体数智化解决方案。'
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
            key: 'global.footerQrTitle',
            label: '页脚二维码卡片标题',
            type: 'text',
            selector: '.footer-qr b',
            defaultValue: '微信扫码直连'
          },
          {
            key: 'global.footerQrSub',
            label: '页脚二维码卡片说明',
            type: 'text',
            selector: '.footer-qr span',
            defaultValue: '获取方案与报价'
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
    shortName: '首页',
    icon: 'home',
    url: '/index.html',
    desc: '管理首页满屏 2.5D 主视觉与中英文 Slogan、业务导览台、产品中心与“一张图”五大闭环、四大场景、双旗舰案例及关于中福云预览。',
    collections: ['platformSteps'],
    sections: [
      {
        id: 'index.heroV2',
        title: '模块 01 · 首屏满屏 2.5D 主视觉与中英文 Slogan',
        desc: '控制首页满屏 2.5D 场景图、英文品牌标语、中文主 Slogan、定位阐释及右侧三枚悬浮数据标签。',
        fields: [
          { key: 'index.heroV2.bg', label: '首屏 2.5D 场景化背景图', type: 'image', selector: '#heroV2Bg', attr: 'src', defaultValue: '/images/hero-v2-25d.jpg', hint: '建议 16:9 深蓝 2.5D 等轴测全景图，左侧留出暗色文字区。' },
          { key: 'index.heroV2.kicker', label: '顶部英文品牌标语', type: 'text', selector: '#heroV2Kicker span', defaultValue: 'ZHONGFU CLOUD' },
          { key: 'index.heroV2.title1', label: '中文主 Slogan（第一行）', type: 'text', selector: '#heroV2Title1', defaultValue: '数智赋能产业升级' },
          { key: 'index.heroV2.title2', label: '中文主 Slogan（第二行高亮）', type: 'text', selector: '#heroV2Title2', defaultValue: '科技领航智慧未来' },
          { key: 'index.heroV2.en', label: '英文副 Slogan', type: 'text', selector: '#heroV2En', defaultValue: 'Empowering Industries with Digital Twin & AIoT' },
          { key: 'index.heroV2.sub', label: '中文定位阐释', type: 'textarea', selector: '#heroV2Sub', defaultValue: '自研数字孪生与 AIoT 引擎 · 软硬一体行业数智化方案商' },
          { key: 'index.heroV2.chipEcoTitle', label: '悬浮标签 1 标题（右上生态岛）', type: 'text', selector: '.h25-chip.c-eco b', defaultValue: '智慧养殖 · 光储充检' },
          { key: 'index.heroV2.chipEcoSub', label: '悬浮标签 1 数据', type: 'text', selector: '.h25-chip.c-eco small', defaultValue: '100% 建档 · 用能降本 20%' },
          { key: 'index.heroV2.chipSiteTitle', label: '悬浮标签 2 标题（右侧工地岛）', type: 'text', selector: '.h25-chip.c-site b', defaultValue: '智慧工地 · 数字孪生' },
          { key: 'index.heroV2.chipSiteSub', label: '悬浮标签 2 数据', type: 'text', selector: '.h25-chip.c-site small', defaultValue: '远程即时指挥 · 8 大模块' },
          { key: 'index.heroV2.chipShipTitle', label: '悬浮标签 3 标题（下方船坞岛）', type: 'text', selector: '.h25-chip.c-ship b', defaultValue: '智慧船厂 · 舱室定位' },
          { key: 'index.heroV2.chipShipSub', label: '悬浮标签 3 数据', type: 'text', selector: '.h25-chip.c-ship small', defaultValue: '99.9% 判向 · 违章降 71%' }
        ]
      },
      {
        id: 'index.bizGuide',
        title: '模块 02 · 首页业务概览交互导览台标题区',
        desc: '九大业务的详细卡片文案与 C4D 插图请在左侧「业务概览」栏目维护。',
        fields: [
          { key: 'index.biz.title', label: '业务导览主标题', type: 'text', selector: '#sec-business .section-head h2', defaultValue: '九大业务全景导览，软硬一体赋能产业升级' },
          { key: 'index.biz.lead', label: '业务导览引导说明', type: 'textarea', selector: '#sec-business .section-head .lead', defaultValue: '悬停快速预览核心能力，点击直达「业务概览」查看完整底座与无标硬件矩阵。' }
        ]
      },
      {
        id: 'index.productsHead',
        title: '模块 03 · 产品中心三大平台与“一张图”标题区',
        desc: '管理首页三大行业产品总览卡，以及下方「安全管控“一张图”五大场景」标题（具体 5 大场景请在紧随其后的富编辑器维护）。',
        fields: [
          { key: 'index.prod.title', label: '产品中心主标题', type: 'text', selector: '#sec-products .section-head:first-of-type h2', defaultValue: '三大核心行业产品平台，软硬一体开箱即用' },
          { key: 'index.prod1.img', label: '产品 1 封面图（智慧船厂）', type: 'image', selector: '#sec-products .prod-card-lg:nth-child(1) .thumb img', attr: 'src', defaultValue: '/images/hero-shipyard-day.jpg' },
          { key: 'index.prod1.title', label: '产品 1 标题', type: 'text', selector: '#sec-products .prod-card-lg:nth-child(1) h3', defaultValue: '智慧船厂安全管控平台' },
          { key: 'index.prod1.desc', label: '产品 1 简述', type: 'textarea', selector: '#sec-products .prod-card-lg:nth-child(1) .body > p', defaultValue: '福盾 SafeYard OS · 以统一软件中台串联船坞、车间与全钢密闭舱室，构建“看得见人、管得住险”安全闭环。' },
          { key: 'index.prod2.img', label: '产品 2 封面图（智慧工地）', type: 'image', selector: '#sec-products .prod-card-lg:nth-child(2) .thumb img', attr: 'src', defaultValue: '/images/biz-construction-day.jpg' },
          { key: 'index.prod2.title', label: '产品 2 标题', type: 'text', selector: '#sec-products .prod-card-lg:nth-child(2) h3', defaultValue: '智慧工地云平台' },
          { key: 'index.prod2.desc', label: '产品 2 简述', type: 'textarea', selector: '#sec-products .prod-card-lg:nth-child(2) .body > p', defaultValue: '福筑 SmartSite OS · 融合三维数字孪生、远程即时指挥与八大监管子系统，为工程项目打造一站式指挥中心。' },
          { key: 'index.prod3.img', label: '产品 3 封面图（智慧养殖场）', type: 'image', selector: '#sec-products .prod-card-lg:nth-child(3) .thumb img', attr: 'src', defaultValue: '/images/case-nanping-deer.jpg' },
          { key: 'index.prod3.title', label: '产品 3 标题', type: 'text', selector: '#sec-products .prod-card-lg:nth-child(3) h3', defaultValue: '智慧养殖场数智平台' },
          { key: 'index.prod3.desc', label: '产品 3 简述', type: 'textarea', selector: '#sec-products .prod-card-lg:nth-child(3) .body > p', defaultValue: '福牧 SmartRanch OS · 针对鹿场与规模化牧场打造，以无标定位项圈/耳标与智能环控实现精细化养殖管护。' },
          { key: 'index.platform.eyebrow', label: '一张图眉标', type: 'text', selector: '#sec-products .platform-head .eyebrow', defaultValue: '旗舰产品实景交互 · 福盾 SAFEYARD OS' },
          { key: 'index.platform.title', label: '一张图标题', type: 'text', selector: '#sec-products .platform-head h3', defaultValue: '智慧造船厂安全管控“一张图”五大闭环演示' }
        ]
      },
      {
        id: 'index.scenes',
        title: '模块 04 · 四大核心应用场景配图与标题',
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
      },
      {
        id: 'index.flagshipCases',
        title: '模块 05 · 首页双旗舰标杆案例预览（东南船厂 & 南平鹿场）',
        desc: '控制首页展示的两张旗舰案例卡配图与简介；完整案例增删改请前往左侧「案例展示」栏目。',
        fields: [
          { key: 'index.fc1.img', label: '旗舰案例 1 封面（东南船厂）', type: 'image', selector: '#sec-cases .fc-card:nth-child(1) .fc-thumb img', attr: 'src', defaultValue: '/images/hero-shipyard-day.jpg' },
          { key: 'index.fc1.title', label: '旗舰案例 1 标题', type: 'text', selector: '#sec-cases .fc-card:nth-child(1) h3', defaultValue: '东南船厂 · 智慧船厂安全管控一体化平台' },
          { key: 'index.fc1.desc', label: '旗舰案例 1 简介', type: 'textarea', selector: '#sec-cases .fc-card:nth-child(1) .fc-body > p', defaultValue: '覆盖干船坞、分段车间与多艘在建船舶密闭舱室，通过全钢船舱精准定位、AOA/蓝牙厂区漫游、作业四核验与 10+ AI 主动识别，构建全厂本质安全闭环。' },
          { key: 'index.fc2.img', label: '旗舰案例 2 封面（南平鹿场）', type: 'image', selector: '#sec-cases .fc-card:nth-child(2) .fc-thumb img', attr: 'src', defaultValue: '/images/case-nanping-deer.jpg' },
          { key: 'index.fc2.title', label: '旗舰案例 2 标题', type: 'text', selector: '#sec-cases .fc-card:nth-child(2) h3', defaultValue: '南平鹿场 · 梅花鹿智慧养殖与全域管护平台' },
          { key: 'index.fc2.desc', label: '旗舰案例 2 简介', type: 'textarea', selector: '#sec-cases .fc-card:nth-child(2) .fc-body > p', defaultValue: '立足南平生态山地鹿场工况，部署无标智能定位项圈、耳标及鹿舍环境传感环控终端，实现鹿群实时定位清点、越栏预警、健康体征监测与温湿自动调控。' }
        ]
      },
      {
        id: 'index.aboutPreview',
        title: '模块 07 · 首页「关于中福云」企业精神与实力概览',
        desc: '新闻资讯预览会自动同步「新闻资讯」栏目的最新 5 篇；此处可编辑首页底部企业精神横幅。',
        fields: [
          { key: 'index.about.eyebrow', label: '企业精神眉标', type: 'text', selector: '#sec-about .ns-spirit small', defaultValue: 'ENTERPRISE SPIRIT · 始于 2014 · 福州 · 国家科技型企业' },
          { key: 'index.about.title', label: '企业精神主标语', type: 'text', selector: '#sec-about .ns-spirit h3', defaultValue: '服务尽善尽美 · 技术精益求精' },
          { key: 'index.about.desc', label: '首页企业实力简述', type: 'textarea', selector: '#sec-about .ns-spirit p', defaultValue: '拥有约 50 人全栈研发团队（95%+ 本科及以上、平均 8 年+ 经验），集齐 ISO9001/14001/45001/50001 四大体系、绿色电力与 ESG 认证；连续中标船政集团、中核集团等央国企重点项目，年均订单产值近亿元，预计未来三年突破 5 亿元。' }
        ]
      }
    ]
  },

  /* =========================================================
     2. 业务概览 (business.html)
     ========================================================= */
  {
    id: 'business',
    name: '业务概览（九大业务与无标硬件）',
    shortName: '业务概览',
    icon: 'grid',
    url: '/business.html',
    desc: '管理业务概览页 Banner 主视觉、九大核心业务卡片及 3D C4D 配图、8 款去 LOGO 硬件终端介绍。',
    sections: [
      {
        id: 'business.banner',
        title: '顶部 Banner 主视觉与导语',
        fields: [
          { key: 'business.hero.title', label: '主标题', type: 'text', selector: '.page-hero h1', defaultValue: '全栈数智化业务与技术底座' },
          { key: 'business.hero.lead', label: '导语描述', type: 'textarea', selector: '.page-hero .lead', defaultValue: '围绕“软件开发底座 + 工业/农牧硬件矩阵 + 物联网 + 人工智能”，深度赋能智慧船厂、智慧工地、智慧养殖场与新能源光储充检四大核心场景。' },
          { key: 'business.hero.img', label: '右侧 3D 配图', type: 'image', selector: '.banner-stage .bs-main img', attr: 'src', defaultValue: '/images/banner-business.jpg' }
        ]
      },
      {
        id: 'business.biz9',
        title: '板块一 · 九大核心业务卡片与 3D C4D 插图',
        desc: '逐项编辑九大业务的名称、核心说明及右侧 3D 融合插图。',
        fields: [
          { key: 'biz.c1.img', label: '01 软件开发 · 3D 插图', type: 'image', selector: '#biz-matrix .biz9-card:nth-child(1) .b9-art-box img', attr: 'src', defaultValue: '/images/biz-c4d-01.jpg' },
          { key: 'biz.c1.title', label: '01 标题', type: 'text', selector: '#biz-matrix .biz9-card:nth-child(1) h3', defaultValue: '软件开发' },
          { key: 'biz.c1.desc', label: '01 简介', type: 'textarea', selector: '#biz-matrix .biz9-card:nth-child(1) .b9-main p', defaultValue: '数十项自主软著沉淀，自研三维实景数字孪生引擎、业务/数据/AI 三大中台与信创私有化底座。' },

          { key: 'biz.c2.img', label: '02 硬件开发 · 3D 插图', type: 'image', selector: '#biz-matrix .biz9-card:nth-child(2) .b9-art-box img', attr: 'src', defaultValue: '/images/biz-c4d-02.jpg' },
          { key: 'biz.c2.title', label: '02 标题', type: 'text', selector: '#biz-matrix .biz9-card:nth-child(2) h3', defaultValue: '硬件开发' },
          { key: 'biz.c2.desc', label: '02 简介', type: 'textarea', selector: '#biz-matrix .biz9-card:nth-child(2) .b9-main p', defaultValue: '船厂防爆终端、鹿场定位项圈与环控终端、AOA 基站及蓝牙定位设备，全系无 LOGO 工业交付。' },

          { key: 'biz.c3.img', label: '03 物联网 · 3D 插图', type: 'image', selector: '#biz-matrix .biz9-card:nth-child(3) .b9-art-box img', attr: 'src', defaultValue: '/images/biz-c4d-03.jpg' },
          { key: 'biz.c3.title', label: '03 标题', type: 'text', selector: '#biz-matrix .biz9-card:nth-child(3) h3', defaultValue: '物联网' },
          { key: 'biz.c3.desc', label: '03 简介', type: 'textarea', selector: '#biz-matrix .biz9-card:nth-child(3) .b9-main p', defaultValue: '多源传感器网络与边缘节点统一纳管，边云协同断网续跑，平滑利旧现场既有监控与设备。' },

          { key: 'biz.c4.img', label: '04 人工智能 · 3D 插图', type: 'image', selector: '#biz-matrix .biz9-card:nth-child(4) .b9-art-box img', attr: 'src', defaultValue: '/images/biz-c4d-04.jpg' },
          { key: 'biz.c4.title', label: '04 标题', type: 'text', selector: '#biz-matrix .biz9-card:nth-child(4) h3', defaultValue: '人工智能' },
          { key: 'biz.c4.desc', label: '04 简介', type: 'textarea', selector: '#biz-matrix .biz9-card:nth-child(4) .b9-main p', defaultValue: '10+ 工业安全视觉主动识别、气体趋势预警与农牧个体健康识别，适配国产算力与私有化模型。' },

          { key: 'biz.c5.img', label: '05 智慧船厂 · 3D 插图', type: 'image', selector: '#biz-matrix .biz9-card:nth-child(5) .b9-art-box img', attr: 'src', defaultValue: '/images/biz-c4d-05.jpg' },
          { key: 'biz.c5.title', label: '05 标题', type: 'text', selector: '#biz-matrix .biz9-card:nth-child(5) h3', defaultValue: '智慧船厂' },
          { key: 'biz.c5.desc', label: '05 简介', type: 'textarea', selector: '#biz-matrix .biz9-card:nth-child(5) .b9-main p', defaultValue: '全钢船舱精准定位、受限空间气体联锁与特殊作业四核验，东南船厂标杆落地，违章降低 71%。' },

          { key: 'biz.c6.img', label: '06 智慧工地 · 3D 插图', type: 'image', selector: '#biz-matrix .biz9-card:nth-child(6) .b9-art-box img', attr: 'src', defaultValue: '/images/biz-c4d-06.jpg' },
          { key: 'biz.c6.title', label: '06 标题', type: 'text', selector: '#biz-matrix .biz9-card:nth-child(6) h3', defaultValue: '智慧工地' },
          { key: 'biz.c6.desc', label: '06 简介', type: 'textarea', selector: '#biz-matrix .biz9-card:nth-child(6) .b9-main p', defaultValue: '数字孪生驱动施工现场可视，集成远程即时指挥、劳务实名、危大监测与绿色双碳管控。' },

          { key: 'biz.c7.img', label: '07 智慧养殖场 · 3D 插图', type: 'image', selector: '#biz-matrix .biz9-card:nth-child(7) .b9-art-box img', attr: 'src', defaultValue: '/images/biz-c4d-07.jpg' },
          { key: 'biz.c7.title', label: '07 标题', type: 'text', selector: '#biz-matrix .biz9-card:nth-child(7) h3', defaultValue: '智慧养殖场' },
          { key: 'biz.c7.desc', label: '07 简介', type: 'textarea', selector: '#biz-matrix .biz9-card:nth-child(7) .b9-main p', defaultValue: '「1+8+1+1」智慧养鹿与规模牧场管理体系，贯通定位盘点、健康预警、耳标溯源与智能环控。' },

          { key: 'biz.c8.img', label: '08 新能源光储充检 · 3D 插图', type: 'image', selector: '#biz-matrix .biz9-card:nth-child(8) .b9-art-box img', attr: 'src', defaultValue: '/images/biz-c4d-08.jpg' },
          { key: 'biz.c8.title', label: '08 标题', type: 'text', selector: '#biz-matrix .biz9-card:nth-child(8) h3', defaultValue: '新能源光储充检智慧管理' },
          { key: 'biz.c8.desc', label: '08 简介', type: 'textarea', selector: '#biz-matrix .biz9-card:nth-child(8) .b9-main p', defaultValue: '融合光伏、储能电站数字孪生、充电运营与电池安全检测，智能削峰填谷降低用能成本 15%–20%。' },

          { key: 'biz.c9.img', label: '09 数智化升级转型 · 3D 插图', type: 'image', selector: '#biz-matrix .biz9-card:nth-child(9) .b9-art-box img', attr: 'src', defaultValue: '/images/biz-c4d-09.jpg' },
          { key: 'biz.c9.title', label: '09 标题', type: 'text', selector: '#biz-matrix .biz9-card:nth-child(9) h3', defaultValue: '数智化升级转型赋能' },
          { key: 'biz.c9.desc', label: '09 简介', type: 'textarea', selector: '#biz-matrix .biz9-card:nth-child(9) .b9-main p', defaultValue: '服务国网、中核、地铁、华润等大型央国企，提供系统集成、电力物资配套与 7×24 三级运维。' }
        ]
      },
      {
        id: 'business.hardware',
        title: '板块三 · 8 款全系去 LOGO 智能硬件矩阵',
        desc: '含船厂安全硬件（4 款）、AOA 与蓝牙定位设备（2 款）、鹿场智慧感知硬件（2 款）。',
        fields: [
          { key: 'biz.hw1.img', label: '硬件 1 配图（主基站通讯设备）', type: 'image', selector: '#hardware-base .hw-card:nth-child(1) .hw-stage img', attr: 'src', defaultValue: '/images/hw-base-station.jpg' },
          { key: 'biz.hw1.name', label: '硬件 1 名称', type: 'text', selector: '#hardware-base .hw-card:nth-child(1) h3', defaultValue: '主基站通讯设备' },
          { key: 'biz.hw1.desc', label: '硬件 1 介绍', type: 'textarea', selector: '#hardware-base .hw-card:nth-child(1) .hw-body p', defaultValue: '船舱与有限空间核心定位网关，工业防水散热机身，强抗全钢屏蔽、防隔舱串层并精准判向。' },

          { key: 'biz.hw2.img', label: '硬件 2 配图（网络中继器）', type: 'image', selector: '#hardware-base .hw-card:nth-child(2) .hw-stage img', attr: 'src', defaultValue: '/images/hw-repeater.jpg' },
          { key: 'biz.hw2.name', label: '硬件 2 名称', type: 'text', selector: '#hardware-base .hw-card:nth-child(2) h3', defaultValue: '网络中继器' },
          { key: 'biz.hw2.desc', label: '硬件 2 介绍', type: 'textarea', selector: '#hardware-base .hw-card:nth-child(2) .hw-body p', defaultValue: '专为深舱、双层底等信号盲区提供稳定无线接力覆盖，免繁琐布线，支持断网缓存续传。' },

          { key: 'biz.hw3.img', label: '硬件 3 配图（四合一气体检测设备）', type: 'image', selector: '#hardware-base .hw-card:nth-child(3) .hw-stage img', attr: 'src', defaultValue: '/images/hw-gas-detector.jpg' },
          { key: 'biz.hw3.name', label: '硬件 3 名称', type: 'text', selector: '#hardware-base .hw-card:nth-child(3) h3', defaultValue: '四合一气体检测设备' },
          { key: 'biz.hw3.desc', label: '硬件 3 介绍', type: 'textarea', selector: '#hardware-base .hw-card:nth-child(3) .hw-body p', defaultValue: '工业隔爆设计，在线监测多种有害与可燃气体并无线回传，超限前 3–5 分钟提前预警并联动通风。' },

          { key: 'biz.hw4.img', label: '硬件 4 配图（强磁声光告警器）', type: 'image', selector: '#hardware-base .hw-card:nth-child(4) .hw-stage img', attr: 'src', defaultValue: '/images/hw-alarm.jpg' },
          { key: 'biz.hw4.name', label: '硬件 4 名称', type: 'text', selector: '#hardware-base .hw-card:nth-child(4) h3', defaultValue: '强磁声光告警器' },
          { key: 'biz.hw4.desc', label: '硬件 4 介绍', type: 'textarea', selector: '#hardware-base .hw-card:nth-child(4) .hw-body p', defaultValue: '强磁吸附免打孔快装于舱口与高危区域，气体超限或应急疏散时秒级触发高分贝警号与爆闪。' },

          { key: 'biz.hw5.img', label: '硬件 5 配图（AOA 高精度定位基站）', type: 'image', selector: '#hardware-base .hw-card:nth-child(5) .hw-stage img', attr: 'src', defaultValue: '/images/hw-aoa-station.jpg' },
          { key: 'biz.hw5.name', label: '硬件 5 名称', type: 'text', selector: '#hardware-base .hw-card:nth-child(5) h3', defaultValue: 'AOA 高精度定位基站' },
          { key: 'biz.hw5.desc', label: '硬件 5 介绍', type: 'textarea', selector: '#hardware-base .hw-card:nth-child(5) .hw-body p', defaultValue: '面向分段车间、总装厂房、智慧工地与室内高精度定位区域，实现亚米级精准定位与低时延追踪。' },

          { key: 'biz.hw6.img', label: '硬件 6 配图（蓝牙定位信标与胸牌终端）', type: 'image', selector: '#hardware-base .hw-card:nth-child(6) .hw-stage img', attr: 'src', defaultValue: '/images/hw-ble-beacon.jpg' },
          { key: 'biz.hw6.name', label: '硬件 6 名称', type: 'text', selector: '#hardware-base .hw-card:nth-child(6) h3', defaultValue: '蓝牙定位信标与胸牌终端' },
          { key: 'biz.hw6.desc', label: '硬件 6 介绍', type: 'textarea', selector: '#hardware-base .hw-card:nth-child(6) .hw-body p', defaultValue: '工业级防尘防水蓝牙信标搭配轻量化人员定位胸牌/帽扣，支持一键 SOS 呼救、考勤联动与超长续航。' },

          { key: 'biz.hw7.img', label: '硬件 7 配图（鹿场智能定位项圈与耳标）', type: 'image', selector: '#hardware-base .hw-card:nth-child(7) .hw-stage img', attr: 'src', defaultValue: '/images/hw-deer-collar.jpg' },
          { key: 'biz.hw7.name', label: '硬件 7 名称', type: 'text', selector: '#hardware-base .hw-card:nth-child(7) h3', defaultValue: '鹿场智能定位项圈与耳标' },
          { key: 'biz.hw7.desc', label: '硬件 7 介绍', type: 'textarea', selector: '#hardware-base .hw-card:nth-child(7) .hw-body p', defaultValue: '专为梅花鹿等特种养殖设计的轻量化防水项圈与智能耳标，实时监测位置、越栏预警与活动健康状态。' },

          { key: 'biz.hw8.img', label: '硬件 8 配图（养殖场环境传感与环控终端）', type: 'image', selector: '#hardware-base .hw-card:nth-child(8) .hw-stage img', attr: 'src', defaultValue: '/images/hw-farm-env.jpg' },
          { key: 'biz.hw8.name', label: '硬件 8 名称', type: 'text', selector: '#hardware-base .hw-card:nth-child(8) h3', defaultValue: '养殖场环境传感与环控终端' },
          { key: 'biz.hw8.desc', label: '硬件 8 介绍', type: 'textarea', selector: '#hardware-base .hw-card:nth-child(8) .hw-body p', defaultValue: '全天候采集鹿舍温湿度、有害气体与空气质量，自动联动风机、湿帘与喷淋设备，保持最佳养殖微环境。' }
        ]
      }
    ]
  },

  /* =========================================================
     3. 产品中心 (product.html)
     ========================================================= */
  {
    id: 'product',
    name: '产品中心（船厂 / 工地 / 养殖 + 无标硬件）',
    shortName: '产品中心',
    icon: 'ship',
    url: '/product.html',
    desc: '管理产品中心 Banner、福盾智慧船厂 5 大软件场景、福筑智慧工地云平台、福牧智慧养殖场平台及 8 款无标硬件矩阵。',
    sections: [
      {
        id: 'product.banner',
        title: '顶部 Banner 主视觉与导语',
        fields: [
          { key: 'product.hero.title', label: '主标题', type: 'text', selector: '.page-hero h1', defaultValue: '核心自研产品与软硬一体平台' },
          { key: 'product.hero.lead', label: '副标题描述', type: 'textarea', selector: '.page-hero .lead', defaultValue: '聚焦智慧船厂、智慧工地与智慧养殖场三大核心产品线，围绕统一数字孪生与 AIoT 中台，配套全系去 LOGO 工业与农牧硬件交钥匙交付。' },
          { key: 'product.hero.img', label: '右侧主视觉配图', type: 'image', selector: '.banner-stage .bs-main img', attr: 'src', defaultValue: '/images/hw-daylight.jpg' },
          { key: 'product.hero.insetImg', label: '右上角三维船舱小图', type: 'image', selector: '.fcard-inset .fi-img img', attr: 'src', defaultValue: '/images/illu-positioning.jpg' }
        ]
      },
      {
        id: 'product.software',
        title: '产品 01 · 福盾智慧船厂 5 大软件场景',
        fields: [
          { key: 'product.sw1.title', label: '场景 01 标题', type: 'text', selector: '#modPanel .mod-pane:nth-child(1) h3', defaultValue: '全钢船舱防串层，厂区全域无缝漫游' },
          { key: 'product.sw1.sub', label: '场景 01 简介', type: 'textarea', selector: '#modPanel .mod-pane:nth-child(1) .sub', defaultValue: '攻克复杂钢结构屏蔽难题，灵活融合舱室定位与 AOA/蓝牙厂区定位，实现船坞、车间与在建舱室统一呈现。' },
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
        id: 'product.siteAndFarm',
        title: '产品 02 & 03 · 智慧工地云平台 & 智慧养殖场数智平台',
        fields: [
          { key: 'product.site.img', label: '智慧工地云平台配图', type: 'image', selector: '#construction-product .sol-media img', attr: 'src', defaultValue: '/images/biz-construction-day.jpg' },
          { key: 'product.site.title', label: '智慧工地主标题', type: 'text', selector: '#construction-product h2', defaultValue: '智慧工地云平台 · 数字孪生智能建造中枢' },
          { key: 'product.site.lead', label: '智慧工地导语', type: 'textarea', selector: '#construction-product .lead', defaultValue: '融合三维数字孪生、物联网感知、远程视频与 AI 主动识别，为施工单位与建设方打造实时监管与一键调度指挥中心。' },
          { key: 'product.farm.img', label: '智慧养殖场平台配图', type: 'image', selector: '#farm-product .sol-media img', attr: 'src', defaultValue: '/images/case-nanping-deer.jpg' },
          { key: 'product.farm.title', label: '智慧养殖场主标题', type: 'text', selector: '#farm-product h2', defaultValue: '智慧养殖场数智平台 · 鹿场与规模牧场精细管护' },
          { key: 'product.farm.lead', label: '智慧养殖场导语', type: 'textarea', selector: '#farm-product .lead', defaultValue: '针对福建南平梅花鹿场等特色养殖与规模化牧场，通过无标智能定位项圈、耳标及圈舍环境传感终端，实现全生命周期健康追踪与品质溯源。' }
        ]
      },
      {
        id: 'product.hardware',
        title: '模块四 · 8 款全系去 LOGO 硬件矩阵与配套终端',
        fields: [
          { key: 'product.hw1.img', label: '硬件 1 配图（主基站通讯设备）', type: 'image', selector: '.hw-gallery .hw-card:nth-child(1) .hw-stage img', attr: 'src', defaultValue: '/images/hw-base-station.jpg' },
          { key: 'product.hw1.name', label: '硬件 1 名称', type: 'text', selector: '.hw-gallery .hw-card:nth-child(1) h3', defaultValue: '主基站通讯设备' },
          { key: 'product.hw1.desc', label: '硬件 1 介绍', type: 'textarea', selector: '.hw-gallery .hw-card:nth-child(1) .hw-body p', defaultValue: '船舱与有限空间核心定位网关，工业防水散热机身，强抗全钢屏蔽、防隔舱串层并精准判向。' },
          { key: 'product.hw2.img', label: '硬件 2 配图（网络中继器）', type: 'image', selector: '.hw-gallery .hw-card:nth-child(2) .hw-stage img', attr: 'src', defaultValue: '/images/hw-repeater.jpg' },
          { key: 'product.hw2.name', label: '硬件 2 名称', type: 'text', selector: '.hw-gallery .hw-card:nth-child(2) h3', defaultValue: '网络中继器' },
          { key: 'product.hw2.desc', label: '硬件 2 介绍', type: 'textarea', selector: '.hw-gallery .hw-card:nth-child(2) .hw-body p', defaultValue: '深舱与双层底信号盲区无线接力覆盖，免繁琐布线，支持断网本地缓存续传。' },
          { key: 'product.hw3.img', label: '硬件 3 配图（四合一气体检测设备）', type: 'image', selector: '.hw-gallery .hw-card:nth-child(3) .hw-stage img', attr: 'src', defaultValue: '/images/hw-gas-detector.jpg' },
          { key: 'product.hw3.name', label: '硬件 3 名称', type: 'text', selector: '.hw-gallery .hw-card:nth-child(3) h3', defaultValue: '四合一气体检测设备' },
          { key: 'product.hw3.desc', label: '硬件 3 介绍', type: 'textarea', selector: '.hw-gallery .hw-card:nth-child(3) .hw-body p', defaultValue: '工业隔爆设计，实时监测多种有害与可燃气体并无线回传，超限前提前预警联动通风。' },
          { key: 'product.hw4.img', label: '硬件 4 配图（强磁声光告警器）', type: 'image', selector: '.hw-gallery .hw-card:nth-child(4) .hw-stage img', attr: 'src', defaultValue: '/images/hw-alarm.jpg' },
          { key: 'product.hw4.name', label: '硬件 4 名称', type: 'text', selector: '.hw-gallery .hw-card:nth-child(4) h3', defaultValue: '强磁声光告警器' },
          { key: 'product.hw4.desc', label: '硬件 4 介绍', type: 'textarea', selector: '.hw-gallery .hw-card:nth-child(4) .hw-body p', defaultValue: '强磁吸附免打孔快装于舱口与高危区，险情或应急疏散时秒级触发高分贝警号与爆闪。' },
          { key: 'product.hw5.img', label: '硬件 5 配图（AOA 高精度定位基站）', type: 'image', selector: '.hw-gallery .hw-card:nth-child(5) .hw-stage img', attr: 'src', defaultValue: '/images/hw-aoa-station.jpg' },
          { key: 'product.hw5.name', label: '硬件 5 名称', type: 'text', selector: '.hw-gallery .hw-card:nth-child(5) h3', defaultValue: 'AOA 高精度定位基站' },
          { key: 'product.hw5.desc', label: '硬件 5 介绍', type: 'textarea', selector: '.hw-gallery .hw-card:nth-child(5) .hw-body p', defaultValue: '面向车间、工地及室内高精度作业区，实现亚米级稳定定位与低时延动态轨迹追踪。' },
          { key: 'product.hw6.img', label: '硬件 6 配图（蓝牙定位信标与胸牌终端）', type: 'image', selector: '.hw-gallery .hw-card:nth-child(6) .hw-stage img', attr: 'src', defaultValue: '/images/hw-ble-beacon.jpg' },
          { key: 'product.hw6.name', label: '硬件 6 名称', type: 'text', selector: '.hw-gallery .hw-card:nth-child(6) h3', defaultValue: '蓝牙定位信标与胸牌终端' },
          { key: 'product.hw6.desc', label: '硬件 6 介绍', type: 'textarea', selector: '.hw-gallery .hw-card:nth-child(6) .hw-body p', defaultValue: '工业防尘防水蓝牙信标搭配轻量化人员定位胸牌/帽扣，支持一键 SOS 与超长续航。' },
          { key: 'product.hw7.img', label: '硬件 7 配图（鹿场智能定位项圈与耳标）', type: 'image', selector: '.hw-gallery .hw-card:nth-child(7) .hw-stage img', attr: 'src', defaultValue: '/images/hw-deer-collar.jpg' },
          { key: 'product.hw7.name', label: '硬件 7 名称', type: 'text', selector: '.hw-gallery .hw-card:nth-child(7) h3', defaultValue: '鹿场智能定位项圈与耳标' },
          { key: 'product.hw7.desc', label: '硬件 7 介绍', type: 'textarea', selector: '.hw-gallery .hw-card:nth-child(7) .hw-body p', defaultValue: '轻量化防水防啃咬设计，实现梅花鹿群实时定位、越栏离群告警与健康活动量监测。' },
          { key: 'product.hw8.img', label: '硬件 8 配图（养殖场环境传感与环控终端）', type: 'image', selector: '.hw-gallery .hw-card:nth-child(8) .hw-stage img', attr: 'src', defaultValue: '/images/hw-farm-env.jpg' },
          { key: 'product.hw8.name', label: '硬件 8 名称', type: 'text', selector: '.hw-gallery .hw-card:nth-child(8) h3', defaultValue: '养殖场环境传感与环控终端' },
          { key: 'product.hw8.desc', label: '硬件 8 介绍', type: 'textarea', selector: '.hw-gallery .hw-card:nth-child(8) .hw-body p', defaultValue: '全天候监测圈舍温湿度与有害气体，自动联动风机湿帘保持最佳生态养殖环境。' },
          { key: 'product.hwc1.desc', label: '配套终端 1 · 智能定位安全帽说明', type: 'textarea', selector: '.hw-companion .hw-mini:nth-child(1) span', defaultValue: '轻量化低功耗定位终端（不含摄像头），支持脱帽/跌落监测、SOS 与震动预警。' },
          { key: 'product.hwc2.desc', label: '配套终端 2 · AI 边缘视觉分析盒说明', type: 'textarea', selector: '.hw-companion .hw-mini:nth-child(2) span', defaultValue: '内置 10+ 工业安全识别及农牧通道识别算法，平滑利旧现场既有监控。' },
          { key: 'product.hwc3.desc', label: '配套终端 3 · 能源微电网边缘网关说明', type: 'textarea', selector: '.hw-companion .hw-mini:nth-child(3) span', defaultValue: '统一采集光伏、储能、充电与电池健康数据，支撑峰谷降本协同调度。' }
        ]
      }
    ]
  },

  /* =========================================================
     4. 应用场景 (solutions.html)
     ========================================================= */
  {
    id: 'solutions',
    name: '应用场景（四大核心行业）',
    shortName: '应用场景',
    icon: 'layers',
    url: '/solutions.html',
    desc: '管理应用场景页顶部 3D Banner，以及智慧船厂、智慧工地、智慧养殖场、新能源光储充检四大核心场景图文与配图。',
    sections: [
      {
        id: 'solutions.banner',
        title: '顶部 Banner 与 3D 配图',
        fields: [
          { key: 'sol.hero.title', label: '主标题', type: 'text', selector: '.page-hero h1', defaultValue: '四大核心行业应用场景方案' },
          { key: 'sol.hero.lead', label: '副标题', type: 'textarea', selector: '.page-hero .lead', defaultValue: '产品讲“我有什么”，应用场景讲“怎么帮你用”——围绕智慧船厂、智慧工地、智慧养殖场与新能源光储充检，量身打造可量化的业务闭环。' },
          { key: 'sol.hero.img', label: '右侧 3D Banner 配图', type: 'image', selector: '.banner-stage .bs-main img', attr: 'src', defaultValue: '/images/banner-solutions.jpg' }
        ]
      },
      {
        id: 'solutions.shipyard',
        title: '01 · 智慧船厂安全管控场景',
        fields: [
          { key: 'sol.ship.img', label: '场景主配图', type: 'image', selector: '#shipyard .sol-media img', attr: 'src', defaultValue: '/images/hero-shipyard-day.jpg' },
          { key: 'sol.ship.title', label: '场景标题', type: 'text', selector: '#shipyard h2', defaultValue: '智慧船厂安全管控场景' },
          { key: 'sol.ship.lead', label: '场景导语', type: 'textarea', selector: '#shipyard .lead', defaultValue: '直击全钢船舱屏蔽难定位、密闭空间窒息风险与外协交叉作业失控痛点，实现从“看得见人”到“管得住险”全闭环。' }
        ]
      },
      {
        id: 'solutions.construction',
        title: '02 · 智慧工地全要素智能监管场景',
        fields: [
          { key: 'sol.con.img', label: '场景主配图', type: 'image', selector: '#construction .sol-media img', attr: 'src', defaultValue: '/images/biz-construction-day.jpg' },
          { key: 'sol.con.title', label: '场景标题', type: 'text', selector: '#construction h2', defaultValue: '智慧工地全要素智能监管场景' },
          { key: 'sol.con.lead', label: '场景导语', type: 'textarea', selector: '#construction .lead', defaultValue: '集成三维数字孪生、物联网感知、远程视频与 AI 主动识别，构建集作业可视、远程即时指挥与碳排放实时统计于一体的工地指挥数据中心。' }
        ]
      },
      {
        id: 'solutions.ranch',
        title: '03 · 智慧养殖场精准管护场景',
        fields: [
          { key: 'sol.ranch.img', label: '场景主配图', type: 'image', selector: '#ranch .sol-media img', attr: 'src', defaultValue: '/images/case-nanping-deer.jpg' },
          { key: 'sol.ranch.title', label: '场景标题', type: 'text', selector: '#ranch h2', defaultValue: '智慧养殖场精准管护场景' },
          { key: 'sol.ranch.lead', label: '场景导语', type: 'textarea', selector: '#ranch .lead', defaultValue: '将无标物联定位、智能环控与 AI 视觉引入梅花鹿等特色养殖场与现代牧场，破解巡栏难、疫病发现晚与圈舍环境波动难题。' }
        ]
      },
      {
        id: 'solutions.energy',
        title: '04 · 新能源光储充检智慧管理场景',
        fields: [
          { key: 'sol.energy.img', label: '场景主配图', type: 'image', selector: '#energy .sol-media img', attr: 'src', defaultValue: '/images/biz-energy.jpg' },
          { key: 'sol.energy.title', label: '场景标题', type: 'text', selector: '#energy h2', defaultValue: '新能源光储充检智慧管理场景' },
          { key: 'sol.energy.lead', label: '场景导语', type: 'textarea', selector: '#energy .lead', defaultValue: '依托能源调度平台与电力工程施工配套能力，打通屋顶光伏、储能微网、超充运营与电池安全健康检测全链条。' }
        ]
      }
    ]
  },

  /* =========================================================
     5. 案例展示 (cases.html)
     ========================================================= */
  {
    id: 'cases',
    name: '案例展示管理（双旗舰 + 交付库）',
    shortName: '案例展示',
    icon: 'trophy',
    url: '/cases.html',
    desc: '管理案例展示页 Banner 配图，并支持动态新增、编辑、多选旗舰标杆（东南船厂/南平鹿场）、排序与删除案例。',
    collections: ['cases'],
    sections: [
      {
        id: 'cases.banner',
        title: '顶部 Banner 与 3D 配图',
        fields: [
          { key: 'cases.hero.title', label: '主标题', type: 'text', selector: '.page-hero h1', defaultValue: '真实交付现场 · 用量化数据说话' },
          { key: 'cases.hero.lead', label: '副标题', type: 'textarea', selector: '.page-hero .lead', defaultValue: '聚焦东南船厂与南平鹿场两大旗舰标杆实践，覆盖智慧船厂、智慧养殖、智慧工地、孪生水利与能源园区全国 30 省市落地交付。' },
          { key: 'cases.hero.img', label: '右侧 3D Banner 配图', type: 'image', selector: '.banner-stage .bs-main img', attr: 'src', defaultValue: '/images/banner-cases.jpg' }
        ]
      }
    ]
  },

  /* =========================================================
     6. 新闻资讯 (news.html)
     ========================================================= */
  {
    id: 'news',
    name: '新闻资讯管理（年度要闻与动态）',
    shortName: '新闻资讯',
    icon: 'news',
    url: '/news.html',
    desc: '管理新闻资讯页 Banner 配图，并支持动态发布文章、设头条、编辑自定义角标与正文配图（首页新闻预览同步更新）。',
    collections: ['news'],
    sections: [
      {
        id: 'news.banner',
        title: '顶部 Banner 与 3D 配图',
        fields: [
          { key: 'news.hero.title', label: '主标题', type: 'text', selector: '.page-hero h1', defaultValue: '年度要闻与企业动态' },
          { key: 'news.hero.lead', label: '副标题', type: 'textarea', selector: '.page-hero .lead', defaultValue: '聚焦中福云年度五大核心里程碑：天使轮融资、东南船厂标杆上线、ISO 四体系与绿电认证、智慧养鹿创新及央国企连续中标。' },
          { key: 'news.hero.img', label: '右侧 3D Banner 配图', type: 'image', selector: '.banner-stage .bs-main img', attr: 'src', defaultValue: '/images/banner-news.jpg' }
        ]
      }
    ]
  },

  /* =========================================================
     7. 关于中福云 (about.html)
     ========================================================= */
  {
    id: 'about',
    name: '关于中福云（简介 / 团队 / 资质 / 招聘）',
    shortName: '关于中福云',
    icon: 'building',
    url: '/about.html',
    desc: '管理公司介绍、企业精神（目标/愿景/使命/价值）、ISO 四体系与绿电 ESG 荣誉资质墙及招贤纳士岗位。',
    sections: [
      {
        id: 'about.banner',
        title: '顶部 Banner 与核心概况',
        fields: [
          { key: 'about.hero.title', label: '公司全称标题', type: 'text', selector: '.page-hero h1', defaultValue: '福建中福云信息科技有限公司' },
          { key: 'about.hero.lead', label: '一句话简介', type: 'textarea', selector: '.page-hero .lead', defaultValue: '成立于 2014 年，总部位于福州市，国家科技型企业。连续中标船政集团、中核集团等大型央国企重点项目，年均订单产值近亿元，预计未来三年突破 5 亿元。' },
          { key: 'about.hero.img', label: '右侧 3D Banner 配图', type: 'image', selector: '.banner-stage .bs-main img', attr: 'src', defaultValue: '/images/banner-about.jpg' }
        ]
      },
      {
        id: 'about.spirit',
        title: '企业精神横幅',
        fields: [
          { key: 'about.spirit.sub', label: '精神眉标', type: 'text', selector: '#pillars .ns-spirit small', defaultValue: 'ENTERPRISE SPIRIT · 创新引领发展 · 科技赢得未来' },
          { key: 'about.spirit.title', label: '核心精神主标语', type: 'text', selector: '#pillars .ns-spirit h3', defaultValue: '服务尽善尽美 · 技术精益求精' },
          { key: 'about.spirit.desc', label: '精神阐释', type: 'textarea', selector: '#pillars .ns-spirit p', defaultValue: '以智能科技赋能产业升级，以自主创新构筑技术根基，以数智融合重塑产业价值，以持续进化拓展科技应用的无限可能。' }
        ]
      },
      {
        id: 'about.profile',
        title: '公司介绍与团队展示配图',
        fields: [
          { key: 'about.prof.title', label: '简介主标题', type: 'text', selector: '#profile h2', defaultValue: '全栈自主研发 · 央国企信赖的数智化方案商' },
          { key: 'about.prof.lead', label: '简介导语', type: 'textarea', selector: '#profile .lead', defaultValue: '中福云信息科技公司成立于 2014 年，总部位于福建省福州市，是国家科技型企业，深耕数字孪生、人工智能、物联网与大数据技术的研发及产业应用。' },
          { key: 'about.prof.img', label: '企业实力配图', type: 'image', selector: '#profile .sol-media img', attr: 'src', defaultValue: '/images/biz-digital-day.jpg' }
        ]
      },
      {
        id: 'about.honors',
        title: '专业与荣誉资质证书墙及 ESG 报告',
        fields: [
          { key: 'about.honor.esgUrl', label: 'ESG 报告 PDF 下载链接', type: 'link', selector: '#honors .section-head a.btn', attr: 'href', defaultValue: 'https://zhongfycn.oss-cn-shanghai.aliyuncs.com/official/esg-2025.pdf' },
          { key: 'about.honor.img1', label: '资质证书墙 1（十项 AAA 信用认证）', type: 'image', selector: '#honors .grid-2 figure:nth-child(1) img', attr: 'src', defaultValue: '/images/certs-credit.jpg' },
          { key: 'about.honor.cap1', label: '资质证书墙 1 说明', type: 'text', selector: '#honors .grid-2 figure:nth-child(1) figcaption', defaultValue: 'AAA 级企业信用/资信等级 · AAA 级诚信供应商 · 信息行业 AAA 级诚信单位 · 碳中和承诺示范单位' },
          { key: 'about.honor.img2', label: '资质证书墙 2（软著专利与 ISO 四体系）', type: 'image', selector: '#honors .grid-2 figure:nth-child(2) img', attr: 'src', defaultValue: '/images/certs-ip.jpg' },
          { key: 'about.honor.cap2', label: '资质证书墙 2 说明', type: 'text', selector: '#honors .grid-2 figure:nth-child(2) figcaption', defaultValue: '数十项自主软件著作权 · 发明专利受理布局 · ISO 四大体系认证 · 中福云 ESG 报告' }
        ]
      },
      {
        id: 'about.careers',
        title: '招贤纳士岗位信息',
        fields: [
          { key: 'about.careers.lead', label: '招聘联系提示', type: 'text', selector: '#careers .section-head .lead', defaultValue: '地点：福州市鼓楼区工业路 568 号 · 咨询 139-6090-8352 / 0591-63508808（陈先生）' },
          { key: 'about.job1.title', label: '岗位 1 名称', type: 'text', selector: '#careers .job-card:nth-child(1) h3', defaultValue: '项目经理' },
          { key: 'about.job1.salary', label: '岗位 1 薪资', type: 'text', selector: '#careers .job-card:nth-child(1) .salary', defaultValue: '月薪面议' },
          { key: 'about.job2.title', label: '岗位 2 名称', type: 'text', selector: '#careers .job-card:nth-child(2) h3', defaultValue: '解决方案经理' },
          { key: 'about.job2.salary', label: '岗位 2 薪资', type: 'text', selector: '#careers .job-card:nth-child(2) .salary', defaultValue: '月薪面议' }
        ]
      }
    ]
  },

  /* =========================================================
     8. 联系我们 (contact.html)
     ========================================================= */
  {
    id: 'contact',
    name: '联系我们',
    shortName: '联系我们',
    icon: 'phone',
    url: '/contact.html',
    desc: '管理联系我们页顶部 3D Banner、电话/座机/邮箱直连卡、总部地址与在线预约引导文案。',
    sections: [
      {
        id: 'contact.banner',
        title: '顶部 Banner 与 3D 配图',
        fields: [
          { key: 'contact.hero.title', label: '主标题', type: 'text', selector: '.page-hero h1', defaultValue: '直连中福云行业专家团队' },
          { key: 'contact.hero.lead', label: '副标题', type: 'textarea', selector: '.page-hero .lead', defaultValue: '支持电话直拨、微信扫码沟通与在线提交需求，专属行业顾问 2 小时内响应、48 小时输出定制方案与演示。' },
          { key: 'contact.hero.img', label: '右侧 3D Banner 配图', type: 'image', selector: '.banner-stage .bs-main img', attr: 'src', defaultValue: '/images/banner-contact.jpg' }
        ]
      },
      {
        id: 'contact.info',
        title: '直连方式与表单引导',
        fields: [
          { key: 'contact.company', label: '公司名称标题', type: 'text', selector: '.contact-grid h2', defaultValue: '福建中福云信息科技有限公司' },
          { key: 'contact.phoneLabel', label: '电话卡片抬头', type: 'text', selector: '#ciPhoneCard span:first-child', defaultValue: '商务与方案咨询（陈先生）' },
          { key: 'contact.phoneVal', label: '联系电话显示', type: 'text', selector: '#ciPhoneCard b', defaultValue: '139-6090-8352' },
          { key: 'contact.landlineEmail', label: '座机与官方邮箱', type: 'text', selector: '#ciPhoneCard span:last-child', defaultValue: '座机：0591-63508808 · 邮箱：284227658@qq.com' },
          { key: 'contact.addrVal', label: '总部地址显示', type: 'text', selector: '#ciAddrCard b', defaultValue: '福建省福州市鼓楼区工业路 568 号武夷星大院 11 号楼 2 层' },
          { key: 'contact.covVal', label: '业务覆盖显示', type: 'text', selector: '#ciCovCard b', defaultValue: '立足福建 · 服务全国 30 个省市' },
          { key: 'contact.formTitle', label: '预约表单标题', type: 'text', selector: '#formCard h3', defaultValue: '留下您的需求，获取专属演示与报价' },
          { key: 'contact.formSub', label: '预约表单说明', type: 'text', selector: '#formCard > p', defaultValue: '提交信息后自动进入中福云预约管理后台，行业解决方案经理将在 2 小时内联系您。' }
        ]
      }
    ]
  },

  /* =========================================================
     9. 细分产品专页 · AIoT 实时数字孪生 (product-aiot.html)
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
     10. 细分产品专页 · 无人机低空经济 (product-drone.html)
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
     11. 细分产品专页 · 光储充检一体化 (product-energy.html)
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
     12. 细分产品专页 · 数智转型与系统集成 (product-digital.html)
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
