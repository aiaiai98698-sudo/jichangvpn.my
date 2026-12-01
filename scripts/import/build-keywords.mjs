import fs from 'node:fs'
import path from 'node:path'

const KW_DIR = path.join(process.cwd(), 'data', 'keywords')
fs.mkdirSync(KW_DIR, { recursive: true })

const ARTICLES = [
  {
    keyword: '20元以内月付机场',
    primaryKeyword: '20元以内月付机场怎么选',
    secondaryKeywords: ['月付机场推荐', '20元月付机场', '低价月付机场'],
    longTailQuestions: ['20元以内月付能买到多少GB流量？', '月付20元和年付99元哪个更划算？'],
    searchIntent: 'Commercial Investigation',
    audience: '预算敏感、希望低试错成本按月付费的用户',
    contentType: 'price',
    parentTopic: '价格与套餐',
    parentCluster: '/pricing/airport/',
    targetUrl: '/articles/budget-20-monthly-airport/',
    articleTitle: '20元以内月付机场怎么选？真实套餐、流量边界与避坑计算',
    relatedArticles: ['/articles/traffic-100gb-how-long/', '/articles/airport-multiplier-explained/'],
    relatedBrands: ['guangsu', 'twilight', 'xiaoming-cloud', 'weitu', 'ermaoyun'],
    conversionIntent: 'medium',
    contentPriority: 'P0',
    contentStatus: 'published',
    sourceRequirements: 'data/plans.json (2026-12-01)',
    lastReviewedAt: '2026-12-01'
  },
  {
    keyword: '100GB流量够用多久',
    primaryKeyword: '100GB机场流量够用多久',
    secondaryKeywords: ['机场流量计算', '看YouTube消耗多少流量', 'ChatGPT消耗流量'],
    longTailQuestions: ['每天看1小时1080P视频一个月要多少GB？', '高倍率节点怎么影响100GB流量？'],
    searchIntent: 'Informational',
    audience: '首次购买机场、不确定该买60GB还是200GB档的新手',
    contentType: 'price',
    parentTopic: '价格与套餐',
    parentCluster: '/pricing/',
    targetUrl: '/articles/traffic-100gb-how-long/',
    articleTitle: '100GB机场流量够用多久？不同场景实测换算与倍率影响',
    relatedArticles: ['/articles/budget-20-monthly-airport/', '/articles/airport-multiplier-explained/'],
    relatedBrands: ['guangsu', 'twilight', 'xiaoming-cloud'],
    conversionIntent: 'medium',
    contentPriority: 'P0',
    contentStatus: 'published',
    sourceRequirements: '经验带宽码率与统一套餐库',
    lastReviewedAt: '2026-12-01'
  },
  {
    keyword: 'IEPL和IPLC有什么区别',
    primaryKeyword: 'IEPL和IPLC与公网中转的区别',
    secondaryKeywords: ['IEPL专线', 'IPLC专线', '如何识别假专线'],
    longTailQuestions: ['IEPL一定比IPLC快吗？', '普通用户怎么判断商家是不是假专线？'],
    searchIntent: 'Informational',
    audience: '希望看懂机场线路术语、避免被营销话术误导的用户',
    contentType: 'knowledge',
    parentTopic: '线路与节点',
    parentCluster: '/lab/lines-and-protocols/',
    targetUrl: '/articles/iepl-vs-iplc-vs-relay/',
    articleTitle: 'IEPL、IPLC与公网中转有什么区别？如何识别未经验证的专线宣传',
    relatedArticles: ['/articles/airport-multiplier-explained/', '/articles/all-nodes-timeout-fix/'],
    relatedBrands: ['guangsu', 'xingdaomeng', 'weitu'],
    conversionIntent: 'low',
    contentPriority: 'P0',
    contentStatus: 'published',
    sourceRequirements: '网络架构公开知识与品牌资料状态',
    lastReviewedAt: '2026-12-01'
  },
  {
    keyword: '机场流量倍率怎么算',
    primaryKeyword: '机场节点倍率是什么意思怎么算',
    secondaryKeywords: ['0.5倍节点', '1倍流量', '高倍率扣流陷阱'],
    longTailQuestions: ['100GB套餐连3倍节点实际能用多少？', '哪些品牌资料标注全节点1倍流量？'],
    searchIntent: 'Informational',
    audience: '担心流量莫名其妙用完的机场用户',
    contentType: 'knowledge',
    parentTopic: '线路与节点',
    parentCluster: '/lab/',
    targetUrl: '/articles/airport-multiplier-explained/',
    articleTitle: '机场节点倍率（0.5x/1x/2x/5x）怎么算？高倍率如何悄悄吃掉你的流量',
    relatedArticles: ['/articles/traffic-100gb-how-long/', '/articles/iepl-vs-iplc-vs-relay/'],
    relatedBrands: ['guangsu', 'xingdaomeng', 'weitu'],
    conversionIntent: 'low',
    contentPriority: 'P0',
    contentStatus: 'published',
    sourceRequirements: 'data/airport-brands.json',
    lastReviewedAt: '2026-12-01'
  },
  {
    keyword: 'Clash Verge Rev安装教程',
    primaryKeyword: 'Clash Verge Rev安装、导入订阅与TUN模式设置',
    secondaryKeywords: ['Clash Verge下载', 'Clash Verge导入订阅', 'Clash TUN模式'],
    longTailQuestions: ['为什么不能继续用原版Clash for Windows？', 'Windows开启TUN模式为什么要装服务模式？'],
    searchIntent: 'How-to',
    audience: 'Windows/macOS/Linux桌面用户',
    contentType: 'tutorial',
    parentTopic: '客户端软件',
    parentCluster: '/clients/clash/',
    targetUrl: '/articles/clash-verge-rev-setup/',
    articleTitle: 'Clash Verge Rev 安装、导入订阅与 TUN 模式完整配置指南',
    relatedArticles: ['/articles/v2rayn-v2rayng-guide/', '/articles/connected-no-internet-dns/'],
    relatedBrands: ['guangsu', 'xiaoming-cloud', 'sujie'],
    conversionIntent: 'low',
    contentPriority: 'P0',
    contentStatus: 'published',
    sourceRequirements: '第三方代理客户端.txt + data/clients.json',
    lastReviewedAt: '2026-12-01'
  },
  {
    keyword: 'Shadowrocket配置教程',
    primaryKeyword: 'Shadowrocket小火箭订阅导入与AI分流规则配置',
    secondaryKeywords: ['小火箭添加订阅', 'iOS小火箭配置模式', 'Shadowrocket规则分流'],
    longTailQuestions: ['小火箭全局路由该选配置还是代理？', '如何避免共享Apple ID锁机风险？'],
    searchIntent: 'How-to',
    audience: 'iPhone / iPad 用户',
    contentType: 'tutorial',
    parentTopic: '客户端软件',
    parentCluster: '/clients/shadowrocket/',
    targetUrl: '/articles/shadowrocket-rules-guide/',
    articleTitle: 'Shadowrocket（小火箭）订阅导入、规则分流与 AI 策略组配置步骤',
    relatedArticles: ['/articles/clash-verge-rev-setup/', '/articles/chatgpt-region-error-fix/'],
    relatedBrands: ['guangsu', 'xiaoming-cloud'],
    conversionIntent: 'low',
    contentPriority: 'P0',
    contentStatus: 'published',
    sourceRequirements: '第三方代理客户端.txt + data/clients.json',
    lastReviewedAt: '2026-12-01'
  },
  {
    keyword: 'v2rayN导入订阅教程',
    primaryKeyword: 'v2rayN与v2rayNG订阅导入、内核选择与常见报错',
    secondaryKeywords: ['v2rayN下载教程', 'v2rayNG更新订阅', 'Android代理配置'],
    longTailQuestions: ['v2rayN压缩包怎么区分SelfContained版本？', 'v2rayNG安卓选arm64-v8a还是universal？'],
    searchIntent: 'How-to',
    audience: 'Windows与Android开源代理用户',
    contentType: 'tutorial',
    parentTopic: '客户端软件',
    parentCluster: '/clients/android/',
    targetUrl: '/articles/v2rayn-v2rayng-guide/',
    articleTitle: 'v2rayN（Windows）与 v2rayNG（Android）订阅导入与常见报错处理',
    relatedArticles: ['/articles/clash-verge-rev-setup/', '/articles/all-nodes-timeout-fix/'],
    relatedBrands: ['guangsu', 'xiaoming-cloud'],
    conversionIntent: 'low',
    contentPriority: 'P0',
    contentStatus: 'published',
    sourceRequirements: '第三方代理客户端.txt + data/clients.json',
    lastReviewedAt: '2026-12-01'
  },
  {
    keyword: '所有节点突然超时怎么办',
    primaryKeyword: '所有机场节点突然超时Timeout快速排查指南',
    secondaryKeywords: ['机场节点超时', '订阅更新后全超时', 'TLS handshake timeout'],
    longTailQuestions: ['系统时间偏差为什么会导致所有节点超时？', '怎么区分是本地宽带问题还是机场服务端故障？'],
    searchIntent: 'Troubleshooting',
    audience: '遇到全线节点超时断连的用户',
    contentType: 'troubleshooting',
    parentTopic: '故障排查',
    parentCluster: '/help/troubleshooting/',
    targetUrl: '/articles/all-nodes-timeout-fix/',
    articleTitle: '所有机场节点突然超时（Timeout）怎么办？6 步快速隔离定位',
    relatedArticles: ['/articles/connected-no-internet-dns/', '/articles/airport-outage-vs-shutdown/'],
    relatedBrands: [],
    conversionIntent: 'none',
    contentPriority: 'P0',
    contentStatus: 'published',
    sourceRequirements: '客户端与代理故障诊断实务',
    lastReviewedAt: '2026-12-01'
  },
  {
    keyword: '节点连接成功打不开网页',
    primaryKeyword: '代理节点已连接但打不开网页与DNS异常修复',
    secondaryKeywords: ['代理没网络', '关闭代理后断网', 'Clash DNS异常'],
    longTailQuestions: ['为什么关掉Clash电脑就上不了网？', '浏览器代理插件和系统代理冲突怎么处理？'],
    searchIntent: 'Troubleshooting',
    audience: '节点有延迟但网页加载失败的桌面/移动用户',
    contentType: 'troubleshooting',
    parentTopic: '故障排查',
    parentCluster: '/help/troubleshooting/',
    targetUrl: '/articles/connected-no-internet-dns/',
    articleTitle: '节点已连接但打不开网页怎么办？系统代理冲突与 DNS 异常修复',
    relatedArticles: ['/articles/all-nodes-timeout-fix/', '/articles/clash-verge-rev-setup/'],
    relatedBrands: [],
    conversionIntent: 'none',
    contentPriority: 'P0',
    contentStatus: 'published',
    sourceRequirements: '操作系统代理与DNS机制',
    lastReviewedAt: '2026-12-01'
  },
  {
    keyword: 'ChatGPT提示地区不支持',
    primaryKeyword: 'ChatGPT提示地区不支持或降智怎么排查',
    secondaryKeywords: ['ChatGPT无法访问', 'ChatGPT香港不能用', 'AI分流节点'],
    longTailQuestions: ['为什么香港节点不能用ChatGPT？', '切换节点后还是报错为什么要清Cookie？'],
    searchIntent: 'Troubleshooting',
    audience: '使用ChatGPT办公与开发的跨区用户',
    contentType: 'troubleshooting',
    parentTopic: 'AI 与流媒体',
    parentCluster: '/scenarios/',
    targetUrl: '/articles/chatgpt-region-error-fix/',
    articleTitle: 'ChatGPT 提示地区不支持或降智怎么办？节点策略与 Cookie 排障',
    relatedArticles: ['/articles/claude-ban-prevention/', '/articles/shadowrocket-rules-guide/'],
    relatedBrands: ['guangsu', 'sujie', 'twilight'],
    conversionIntent: 'low',
    contentPriority: 'P0',
    contentStatus: 'published',
    sourceRequirements: 'AI平台区域规则与品牌资料边界',
    lastReviewedAt: '2026-12-01'
  },
  {
    keyword: 'Claude防封号节点选择',
    primaryKeyword: 'Claude连接失败排查与防封号节点选择指南',
    secondaryKeywords: ['Claude封号原因', 'Claude机场节点', 'AI纯净IP'],
    longTailQuestions: ['为什么免费机场登录Claude极易秒封？', '如何降低跨地区切换IP触发风控的概率？'],
    searchIntent: 'Informational',
    audience: '重度使用Claude编程与写作的个人与团队用户',
    contentType: 'knowledge',
    parentTopic: 'AI 与流媒体',
    parentCluster: '/scenarios/',
    targetUrl: '/articles/claude-ban-prevention/',
    articleTitle: 'Claude 连接失败与防封号指南：节点 IP 纯净度与地区选择',
    relatedArticles: ['/articles/chatgpt-region-error-fix/', '/articles/iepl-vs-iplc-vs-relay/'],
    relatedBrands: ['guangsu', 'sujie', 'twilight'],
    conversionIntent: 'low',
    contentPriority: 'P0',
    contentStatus: 'published',
    sourceRequirements: 'AI风控常识与品牌资料边界',
    lastReviewedAt: '2026-12-01'
  },
  {
    keyword: '机场突然停止服务怎么办',
    primaryKeyword: '机场临时维护与跑路停运怎么区分？留证与替代方案',
    secondaryKeywords: ['机场跑路判断', '机场不退款怎么办', '机场备用方案'],
    longTailQuestions: ['节点全红多久才算疑似失联？', '为什么建议主力月付+小额不限时双保险？'],
    searchIntent: 'Informational',
    audience: '遭遇服务商异常或希望提前防跑路的用户',
    contentType: 'risk',
    parentTopic: '风险与替代',
    parentCluster: '/help/risks/',
    targetUrl: '/articles/airport-outage-vs-shutdown/',
    articleTitle: '机场临时维护与跑路停运怎么区分？留证步骤与备用替代方案',
    relatedArticles: ['/articles/all-nodes-timeout-fix/', '/articles/budget-20-monthly-airport/'],
    relatedBrands: ['guangsu', 'twilight', 'ermaoyun'],
    conversionIntent: 'low',
    contentPriority: 'P0',
    contentStatus: 'published',
    sourceRequirements: '风险证据分级标准',
    lastReviewedAt: '2026-12-01'
  }
]

// 1. article-keyword-map.json
fs.writeFileSync(path.join(KW_DIR, 'article-keyword-map.json'), JSON.stringify(ARTICLES, null, 2), 'utf-8')

// 2. longtail-master.csv
const masterHeader = ['keyword', 'primary_keyword', 'intent', 'parent_topic', 'parent_cluster', 'target_url', 'priority', 'status', 'volume_status']
const masterRows = [
  masterHeader,
  ...ARTICLES.map((a) => [a.keyword, a.primaryKeyword, a.searchIntent, a.parentTopic, a.parentCluster, a.targetUrl, a.contentPriority, a.contentStatus, 'unverified'])
]
fs.writeFileSync(
  path.join(KW_DIR, 'longtail-master.csv'),
  '\uFEFF' + masterRows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n'),
  'utf-8'
)

// 3. content-priority.csv
const prioHeader = ['priority', 'target_url', 'article_title', 'content_type', 'conversion_intent', 'status']
const prioRows = [
  prioHeader,
  ...ARTICLES.map((a) => [a.contentPriority, a.targetUrl, a.articleTitle, a.contentType, a.conversionIntent, a.contentStatus])
]
fs.writeFileSync(
  path.join(KW_DIR, 'content-priority.csv'),
  '\uFEFF' + prioRows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n'),
  'utf-8'
)

// 4. cluster-map.json
const clusters = {}
for (const a of ARTICLES) {
  if (!clusters[a.parentTopic]) clusters[a.parentTopic] = []
  clusters[a.parentTopic].push({ title: a.articleTitle, url: a.targetUrl, parentCluster: a.parentCluster, intent: a.searchIntent })
}
fs.writeFileSync(path.join(KW_DIR, 'cluster-map.json'), JSON.stringify({ updatedAt: '2026-12-01', clusters }, null, 2), 'utf-8')

console.log(`Built longtail keyword system: ${ARTICLES.length} P0 published article mappings.`)
