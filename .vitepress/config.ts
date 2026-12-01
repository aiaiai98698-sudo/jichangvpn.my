import { defineConfig } from 'vitepress'
import fs from 'node:fs'
import path from 'node:path'

const SITE_URL = 'https://jichangvpn.my'
const geoFacts = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'data', 'geo-facts.json'), 'utf-8'))

const BREADCRUMB_LABELS: Record<string, string> = {
  airport: '机场推荐',
  vpn: 'VPN推荐',
  compare: '对比中心',
  brands: '品牌数据库',
  pricing: '套餐与价格',
  clients: '软件与客户端',
  scenarios: 'AI与流媒体',
  lab: '网络实验室',
  help: '教程与工具',
  articles: '三级深度文章',
  about: '关于与透明度',
  sitemap: '网站地图'
}

export default defineConfig({
  lang: 'zh-CN',
  title: '机场VPN',
  titleTemplate: ':title｜机场VPN · Dual Connect Intelligence',
  description:
    '机场VPN提供机场推荐、VPN评测、品牌横向对比、套餐价格排行榜、客户端指南及网络性能资料，帮助用户比较不同网络服务并选择适合自身需求的套餐。',
  cleanUrls: true,
  lastUpdated: false,
  srcExclude: [
    'README.md',
    'SOURCE_INVENTORY.md',
    'DATA_DICTIONARY.md',
    'BRAND_DATA_CONFLICTS.md',
    'DATA_AUDIT_REPORT.md',
    'SITE_DNA.md',
    'CONTENT_STRATEGY.md',
    'DEPLOYMENT.md',
    'QA_REPORT.md',
    'seo/**',
    'reports/**'
  ],
  sitemap: {
    hostname: SITE_URL,
    transformItems(items) {
      return items.filter((item) => !item.url.includes('404'))
    }
  },
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg?v=3' }],
    ['link', { rel: 'shortcut icon', href: '/favicon.svg?v=3' }],
    ['link', { rel: 'apple-touch-icon', href: '/images/avatar.webp' }],
    ['meta', { name: 'theme-color', content: '#172C46' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: '机场VPN · Dual Connect Intelligence' }],
    ['meta', { property: 'og:image', content: `${SITE_URL}/images/og-cover.png` }],
    ['meta', { property: 'og:image:width', content: '1200' }],
    ['meta', { property: 'og:image:height', content: '630' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    // Optional Search Engine Verification Meta Slots (populated only when real codes are provided via env)
    ...(process.env.SEO_GOOGLE_VERIFY ? [['meta', { name: 'google-site-verification', content: process.env.SEO_GOOGLE_VERIFY }] as [string, Record<string, string>]] : []),
    ...(process.env.SEO_BING_VERIFY ? [['meta', { name: 'msvalidate.01', content: process.env.SEO_BING_VERIFY }] as [string, Record<string, string>]] : []),
    ...(process.env.SEO_SHENMA_VERIFY ? [['meta', { name: 'shenma-site-verification', content: process.env.SEO_SHENMA_VERIFY }] as [string, Record<string, string>]] : []),
    ...(process.env.SEO_BAIDU_VERIFY ? [['meta', { name: 'baidu-site-verification', content: process.env.SEO_BAIDU_VERIFY }] as [string, Record<string, string>]] : [])
  ],
  transformHtml(code) {
    // Mark only main content container for Pagefind to exclude navbar/sidebar/footer noise
    return code
      .replace('<main class="main"', '<main class="main" data-pagefind-body')
      .replace('<div class="dci-home"', '<div class="dci-home" data-pagefind-body')
  },
  transformHead({ pageData }) {
    const relPath = pageData.relativePath
      .replace(/index\.md$/, '')
      .replace(/\.md$/, '')
    const canonical = relPath ? `${SITE_URL}/${relPath.replace(/^\/|\/$/g, '')}/` : `${SITE_URL}/`
    const title = pageData.frontmatter.title || pageData.title || '机场VPN'
    const description =
      pageData.frontmatter.description ||
      '机场VPN（Dual Connect Intelligence）提供机场推荐、VPN评测、双体系对比、价格排行与消费决策工具。'

    const isHome = pageData.relativePath === 'index.md'
    const isArticle =
      relPath.startsWith('articles/') ||
      (relPath.startsWith('brands/airport/') && relPath !== 'brands/airport/') ||
      (relPath.startsWith('compare/') && relPath.includes('-vs-'))
    const isItemList = ['brands/', 'brands/airport/', 'pricing/', 'pricing/airport/', 'airport/ranking/'].includes(relPath)

    const orgSchema = {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: '机场VPN · Dual Connect Intelligence',
      url: SITE_URL,
      logo: `${SITE_URL}/images/avatar.webp`
    }

    const graph: any[] = isHome
      ? [
          orgSchema,
          {
            '@type': 'WebSite',
            '@id': `${SITE_URL}/#website`,
            name: title,
            description,
            url: `${SITE_URL}/`,
            inLanguage: 'zh-CN',
            publisher: { '@id': `${SITE_URL}/#organization` }
          }
        ]
      : [
          {
            '@type': isArticle ? 'Article' : isItemList ? 'CollectionPage' : 'WebPage',
            name: title,
            headline: isArticle ? title : undefined,
            description,
            url: canonical,
            inLanguage: 'zh-CN',
            datePublished: pageData.frontmatter.date || '2026-12-01',
            dateModified: pageData.frontmatter.updated || '2026-12-01',
            publisher: orgSchema
          }
        ]

    if (!isHome) {
      const segs = relPath.replace(/^\/|\/$/g, '').split('/').filter(Boolean)
      const listItems = [{ '@type': 'ListItem', position: 1, name: '首页', item: `${SITE_URL}/` }]
      let acc = ''
      segs.forEach((s, idx) => {
        acc += `/${s}`
        const isLast = idx === segs.length - 1
        listItems.push({
          '@type': 'ListItem',
          position: idx + 2,
          name: isLast ? title : BREADCRUMB_LABELS[s] || s,
          item: `${SITE_URL}${acc}/`
        })
      })
      graph.push({ '@type': 'BreadcrumbList', itemListElement: listItems })
    }

    if (relPath === 'help/faq/') {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: geoFacts.map((f: any) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer }
        }))
      })
    }

    const jsonLd = { '@context': 'https://schema.org', '@graph': graph }

    const robotsContent =
      pageData.frontmatter.noindex || pageData.isNotFound ? 'noindex, follow' : 'index, follow'

    const headTags: any[] = [
      ['link', { rel: 'canonical', href: canonical }],
      ['meta', { name: 'robots', content: robotsContent }],
      ['meta', { property: 'og:type', content: isArticle ? 'article' : 'website' }],
      ['meta', { property: 'og:title', content: title }],
      ['meta', { property: 'og:description', content: description }],
      ['meta', { property: 'og:url', content: canonical }],
      ['script', { type: 'application/ld+json' }, JSON.stringify(jsonLd)]
    ]

    if (isArticle) {
      headTags.push(['meta', { property: 'article:published_time', content: String(pageData.frontmatter.date || '2026-12-01') }])
      headTags.push(['meta', { property: 'article:modified_time', content: String(pageData.frontmatter.updated || '2026-12-01') }])
    }

    return headTags
  },
  themeConfig: {
    logo: '/images/avatar.webp',
    siteTitle: '机场VPN',
    nav: [
      {
        text: '机场推荐',
        items: [
          { text: '机场推荐总览', link: '/airport/' },
          { text: '机场排行榜', link: '/airport/ranking/' },
          { text: '便宜与性价比机场', link: '/airport/budget/' },
          { text: '稳定与老牌专线', link: '/airport/stable/' },
          { text: '不限时流量机场', link: '/airport/one-time/' },
          { text: '免费机场现状与风险', link: '/airport/free/' },
          { text: '机场订阅机制指南', link: '/airport/subscription/' }
        ]
      },
      {
        text: 'VPN推荐',
        items: [
          { text: 'VPN推荐总览', link: '/vpn/' },
          { text: 'VPN品牌排行与分类', link: '/vpn/ranking/' },
          { text: '免费VPN评估与限制', link: '/vpn/free/' },
          { text: '付费商业VPN分析', link: '/vpn/paid/' },
          { text: 'VPN隐私与审计解析', link: '/vpn/privacy/' },
          { text: 'VPN替代方案', link: '/vpn/alternatives/' }
        ]
      },
      {
        text: '对比中心',
        items: [
          { text: 'Compare Studio 工作台', link: '/compare/' },
          { text: '机场与VPN核心区别', link: '/compare/airport-vs-vpn/' },
          { text: '机场与VPN使用成本对比', link: '/compare/cost/' },
          { text: '机场与VPN隐私安全对比', link: '/compare/privacy/' },
          { text: '机场与VPN性能与协议对比', link: '/compare/performance/' },
          { text: '免费与付费服务对比', link: '/compare/free-vs-paid/' },
          { text: '光速云 vs 暮光加速', link: '/compare/guangsu-vs-twilight/' },
          { text: '光速云 vs 飞猫云', link: '/compare/guangsu-vs-flycat/' },
          { text: '光速云 vs 小明 Cloud', link: '/compare/guangsu-vs-xiaoming/' }
        ]
      },
      {
        text: '品牌库',
        items: [
          { text: '双体系品牌库总览', link: '/brands/' },
          { text: '32家机场品牌数据库', link: '/brands/airport/' },
          { text: 'VPN与网络工具档案', link: '/brands/vpn/' },
          { text: '★ 第一主推：光速云深度评测', link: '/brands/airport/guangsu/' }
        ]
      },
      {
        text: '套餐价格',
        items: [
          { text: '价格与成本中心', link: '/pricing/' },
          { text: '机场三大价格排行榜', link: '/pricing/airport/' },
          { text: 'VPN首期与续费成本', link: '/pricing/vpn/' },
          { text: '一次性不限时套餐榜', link: '/pricing/one-time/' },
          { text: '优惠码汇总与状态', link: '/pricing/coupons/' }
        ]
      },
      {
        text: '客户端',
        items: [
          { text: '客户端与兼容性中心', link: '/clients/' },
          { text: 'Windows 客户端', link: '/clients/windows/' },
          { text: 'Android 客户端', link: '/clients/android/' },
          { text: 'iOS 客户端', link: '/clients/ios/' },
          { text: 'macOS 客户端', link: '/clients/macos/' },
          { text: 'Linux 客户端', link: '/clients/linux/' },
          { text: 'OpenWrt 软路由', link: '/clients/openwrt/' },
          { text: 'Clash / Mihomo 专题', link: '/clients/clash/' },
          { text: 'Shadowrocket 小火箭专题', link: '/clients/shadowrocket/' }
        ]
      },
      { text: '场景', link: '/scenarios/' },
      {
        text: '实验室',
        items: [
          { text: '网络实验室总览', link: '/lab/' },
          { text: '机场历史测速与证据', link: '/lab/airport-performance/' },
          { text: 'VPN性能测试方法', link: '/lab/vpn-performance/' },
          { text: '节点与地区分析', link: '/lab/nodes/' },
          { text: 'IEPL/IPLC与协议百科', link: '/lab/lines-and-protocols/' },
          { text: '测试方法与透明度', link: '/lab/methodology/' }
        ]
      },
      {
        text: '工具教程',
        items: [
          { text: '教程与帮助中心', link: '/help/' },
          { text: '消费决策工具箱（8大工具）', link: '/help/tools/' },
          { text: '网络故障诊断', link: '/help/troubleshooting/' },
          { text: '消费风险与防坑', link: '/help/risks/' },
          { text: '热门问答（GEO/FAQ）', link: '/help/faq/' },
          { text: '关于与透明度说明', link: '/about/' }
        ]
      }
    ],
    sidebar: {
      '/airport/': [
        {
          text: '机场订阅服务体系',
          items: [
            { text: '机场推荐总览', link: '/airport/' },
            { text: '机场排行榜', link: '/airport/ranking/' },
            { text: '便宜与性价比机场', link: '/airport/budget/' },
            { text: '稳定与老牌专线机场', link: '/airport/stable/' },
            { text: '不限时流量机场', link: '/airport/one-time/' },
            { text: '免费机场现状与风险', link: '/airport/free/' },
            { text: '机场订阅机制与客户端', link: '/airport/subscription/' }
          ]
        }
      ],
      '/vpn/': [
        {
          text: '传统VPN与分类研究',
          items: [
            { text: 'VPN推荐总览', link: '/vpn/' },
            { text: 'VPN品牌排行与分类', link: '/vpn/ranking/' },
            { text: '免费VPN评估与限制', link: '/vpn/free/' },
            { text: '付费商业VPN分析', link: '/vpn/paid/' },
            { text: 'VPN隐私与审计解析', link: '/vpn/privacy/' },
            { text: 'VPN替代方案', link: '/vpn/alternatives/' }
          ]
        }
      ],
      '/compare/': [
        {
          text: '双体系对比中心',
          items: [
            { text: 'Compare Studio 交互对比', link: '/compare/' },
            { text: '机场与VPN核心区别', link: '/compare/airport-vs-vpn/' },
            { text: '使用成本深度对比', link: '/compare/cost/' },
            { text: '隐私与安全机制对比', link: '/compare/privacy/' },
            { text: '性能、线路与协议对比', link: '/compare/performance/' },
            { text: '免费与付费服务对比', link: '/compare/free-vs-paid/' }
          ]
        },
        {
          text: '热门品牌横向对比',
          items: [
            { text: '光速云 vs 暮光加速', link: '/compare/guangsu-vs-twilight/' },
            { text: '光速云 vs 飞猫云', link: '/compare/guangsu-vs-flycat/' },
            { text: '光速云 vs 小明 Cloud', link: '/compare/guangsu-vs-xiaoming/' }
          ]
        }
      ],
      '/clients/': [
        {
          text: '六大平台客户端知识库',
          items: [
            { text: '客户端与兼容性总览', link: '/clients/' },
            { text: 'Windows 客户端', link: '/clients/windows/' },
            { text: 'Android 客户端', link: '/clients/android/' },
            { text: 'iOS 客户端', link: '/clients/ios/' },
            { text: 'macOS 客户端', link: '/clients/macos/' },
            { text: 'Linux 客户端', link: '/clients/linux/' },
            { text: 'OpenWrt 软路由', link: '/clients/openwrt/' },
            { text: 'Clash / Mihomo 专题', link: '/clients/clash/' },
            { text: 'Shadowrocket 小火箭', link: '/clients/shadowrocket/' }
          ]
        }
      ],
      '/lab/': [
        {
          text: 'Dark Network Observatory',
          items: [
            { text: '网络实验室总览', link: '/lab/' },
            { text: '机场历史测速与证据', link: '/lab/airport-performance/' },
            { text: 'VPN性能测试方法', link: '/lab/vpn-performance/' },
            { text: '节点与地区分析', link: '/lab/nodes/' },
            { text: 'IEPL/IPLC与协议百科', link: '/lab/lines-and-protocols/' },
            { text: '测试方法与透明度', link: '/lab/methodology/' }
          ]
        }
      ],
      '/help/': [
        {
          text: '消费决策工具与教程',
          items: [
            { text: '帮助中心总览', link: '/help/' },
            { text: '消费决策工具箱', link: '/help/tools/' },
            { text: '网络故障诊断', link: '/help/troubleshooting/' },
            { text: '消费风险与防坑', link: '/help/risks/' },
            { text: '热门问答（GEO/FAQ）', link: '/help/faq/' }
          ]
        }
      ]
    },
    outline: {
      level: [2, 3],
      label: '本页目录'
    },
    docFooter: {
      prev: '上一篇',
      next: '下一篇'
    },
    returnToTopLabel: '返回顶部',
    sidebarMenuLabel: '栏目导航',
    darkModeSwitchLabel: '主题',
    footer: {
      message: '机场VPN · Dual Connect Intelligence｜比较每一种连接，选择更适合自己的网络服务。本站包含商业推广链接，独立编辑分析与客观数据保持透明分离。',
      copyright: '© 2026 jichangvpn.my · Telegram: @XXFF555333 · HTML网站地图 /sitemap/'
    }
  }
})
