import fs from 'node:fs'
import path from 'node:path'

const WORKSPACE = process.cwd()
const SOURCE_DIR = 'C:\\Users\\Pro User\\Desktop\\机场品牌信息'
const DATA_DIR = path.join(WORKSPACE, 'data')
const SEO_DIR = path.join(WORKSPACE, 'seo')

for (const dir of [
  DATA_DIR,
  path.join(DATA_DIR, 'airport-brands'),
  path.join(DATA_DIR, 'vpn-brands'),
  path.join(DATA_DIR, 'plans'),
  path.join(DATA_DIR, 'clients'),
  path.join(DATA_DIR, 'compatibility'),
  path.join(DATA_DIR, 'performance'),
  path.join(DATA_DIR, 'affiliates'),
  path.join(DATA_DIR, 'facts'),
  SEO_DIR
]) {
  fs.mkdirSync(dir, { recursive: true })
}

// Commercial display order from top of 推广机场品牌清单.txt
const COMMERCIAL_ORDER = [
  '光速云',
  '暮光加速',
  '飞猫云',
  '微风网络',
  '大佬云',
  '星岛梦',
  '速界',
  '隐形人',
  'U1S1',
  '唯兔云',
  '小明 Cloud',
  '二猫云'
]

const SLUG_MAP = {
  '光速云': 'guangsu',
  '暮光加速': 'twilight',
  '飞猫云': 'flycat',
  '微风网络': 'breezenet',
  '大佬云': 'dalaoyun',
  '星岛梦': 'xingdaomeng',
  '隐形人': 'yinxingren',
  '小明 Cloud': 'xiaoming-cloud',
  '无忧链接': 'wuyou-link',
  '唯兔云': 'weitu',
  'Firefly': 'firefly',
  '二猫云': 'ermaoyun',
  '宇宙云': 'yuzhouyun',
  'U1S1': 'u1s1',
  '灵猫网络': 'lingmao',
  '极连云': 'jilianyun',
  '光年梯': 'guangnianti',
  '一翻云': 'yifanyun',
  'SOGO云': 'sogoyun',
  '可信云': 'kexinyun',
  '速界': 'sujie',
  '闪跃': 'shanyue',
  '全球云': 'quanqiuyun',
  '闪电鼠': 'shandianshu',
  '云界线': 'yunjiexian',
  '榴莲云': 'liulianyun',
  '神行加速': 'shenxing',
  '环球梯': 'huanqiuti',
  '梯子云': 'tiziyun',
  '灵动云': 'lingdongyun',
  '浪网': 'langwang',
  '边缘节点 EdgeNova': 'edgenova'
}

const ACCENT_COLORS = [
  '#3975B9', '#2E6DA4', '#397C75', '#2B7A9E', '#4F6D9A', '#3B6FD8',
  '#4A7C59', '#5A67D8', '#2C7A7B', '#6B5CE7', '#0F766E', '#336699',
  '#475569', '#2563EB', '#0D9488', '#4338CA', '#0284C7', '#1D4ED8',
  '#0369A1', '#374151', '#1E40AF', '#047857', '#155E75', '#3F6212',
  '#4C1D95', '#7C2D12', '#1E3A8A', '#065F46', '#164E63', '#52525B',
  '#475569', '#334155'
]

const HISTORICAL_SLUGS = new Set(['yuzhouyun', 'lingdongyun', 'langwang', 'edgenova'])

const GUANGSU_ORIGINAL_TERMS = {
  '光速云·致敬斯诺克147永久套餐': {
    price: 147,
    traffic: '247GB永久版',
    positioning: '一次性永久版无忧过期',
    line: '原生稳定节点、单节点最高2.5Gbps',
    devices: '不限设备',
    nodes: '香港×20、台湾×5、日本×10、新加坡×10、美国×10、马来西亚×2、英国、法国、德国、土耳其、泰国、巴西等',
    suitable: '办公、邮件、资料、聊天、轻度视频',
    unlockClaim: '跨境电商｜TikTok 直播｜社媒投放/推广｜远程办公/内网访问 等高要求业务。',
    discount: '不打折'
  },
  '光速云·轻量版': {
    price: 99,
    traffic: '69GB/月',
    positioning: '轻量入门',
    line: '原生稳定节点',
    devices: '不限设备',
    nodes: '香港×20、台湾×5、日本×10、新加坡×10、美国×10、马来西亚×2、英国、法国、德国、土耳其、泰国、巴西等',
    suitable: '办公、邮件、资料、聊天、轻度视频',
    unlockClaim: '跨境电商｜TikTok 直播｜社媒投放/推广｜远程办公/内网访问 等高要求业务。',
    discount: '不打折'
  },
  '光速云·极速版': {
    price: 25,
    traffic: '168GB/月',
    positioning: '主力日常月付',
    line: '全球IPLC',
    multiplier: '全节点×1',
    speed: '单节点最高2.5Gbps',
    devices: '不限设备',
    nodes: '香港×20、台湾×5、日本×10、新加坡×10、美国×10、马来西亚×2、英国、法国、德国、土耳其、泰国、巴西等',
    ops: '7×24',
    unlockClaim: '跨境电商｜TikTok 直播｜社媒投放/推广｜远程办公/内网访问 等高要求业务。',
    discount: '半年9折 / 年付8折 / 两年75折 / 三年7折'
  },
  '光速云·定制套餐': {
    price: 680,
    traffic: '500GB/月',
    positioning: '专属独立部署定制版',
    line: '按需独立部署，线下确认需求、全 IPLC 专线接入，超低时延与高可用架构，满足长时稳定传输、为每位用户分配专属原生 IP 与独立带宽，稳定性与隐私隔离更强。',
    multiplier: '独享原生 IP / 独立带宽根据业务场景单独开通与部署，客服一对一确认线路类型与覆盖地区。',
    speed: '单节点最高2.5Gbps',
    devices: '不限客户端数量，多端同时在线无门槛',
    nodes: '香港×20、台湾×5、日本×10、新加坡×10、美国×10、马来西亚×2、英国、法国、德国、土耳其、泰国、巴西等全球节点，均可灵活配置',
    ops: '7×24',
    unlockClaim: '跨境电商｜TikTok 直播｜社媒投放/推广｜远程办公/内网访问 等高要求业务。',
    discount: '半年9折 / 年付8折 / 两年75折 / 三年7折'
  }
}

function parseBillingCycle(raw) {
  const s = raw.trim()
  if (s.includes('月付')) return 'monthly'
  if (s.includes('季付')) return 'quarterly'
  if (s.includes('半年付')) return 'semi-annual'
  if (s.includes('两年付')) return 'biennial'
  if (s.includes('三年付')) return 'triennial'
  if (s.includes('年付')) return 'yearly'
  if (s === '1年' || s.includes('365天')) return '365-days'
  if (s.includes('一次性')) return 'one-time'
  return 'other'
}

function parseTrafficGb(raw) {
  const s = raw.trim()
  if (s.includes('待核实') || s.includes('遮挡')) return null
  const tb = s.match(/([\d.]+)\s*T(?:B)?/i)
  if (tb) return Math.round(parseFloat(tb[1]) * 1024)
  const gb = s.match(/([\d.]+)\s*G(?:B)?/i)
  if (gb) return parseFloat(gb[1])
  return null
}

function parseTrafficCycle(rawCycle, billingCycle, brandSlug) {
  const s = rawCycle.trim()
  if (brandSlug === 'xiaoming-cloud' && (s.includes('1年') || billingCycle === '365-days')) {
    return 'yearly-total'
  }
  if (s.includes('一次性') || s.includes('不过期') || billingCycle === 'one-time') {
    return 'one-time-total'
  }
  return 'monthly-reset'
}

function slugifyPlan(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9\u4e00-\u9fa5]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

function parseBrands() {
  const raw = fs.readFileSync(path.join(SOURCE_DIR, '推广机场品牌清单.txt'), 'utf-8')
  const sections = raw.split(/\r?\n(?=## \d{2}\. )/).filter((s) => /^## \d{2}\. /.test(s.trim()))

  const brands = []
  const allPlans = []
  const affiliates = []
  const seenPlanKeys = new Set()

  sections.forEach((sec, idx) => {
    const lines = sec.split(/\r?\n/)
    const headerMatch = lines[0].match(/^## (\d{2})\.\s+(.+?)｜(.+)$/)
    if (!headerMatch) return

    const fileOrder = parseInt(headerMatch[1], 10)
    const name = headerMatch[2].trim()
    const fileTag = headerMatch[3].trim()
    const slug = SLUG_MAP[name]
    if (!slug) {
      throw new Error(`Missing slug mapping for brand: ${name}`)
    }

    const commercialIdx = COMMERCIAL_ORDER.indexOf(name)
    const commercialRank = commercialIdx >= 0 ? commercialIdx + 1 : null
    const featured = commercialRank !== null
    const archiveStatus = HISTORICAL_SLUGS.has(slug) ? 'historical' : 'active'

    // Affiliate URL & candidates
    const urlMatch = sec.match(/\*\*(?:原始推广入口|候选A|历史入口)[^*]*\*\*\s*`([^`]+)`/)
    const primaryUrl = urlMatch ? urlMatch[1].trim() : null
    const candidateBMatch = sec.match(/推广链接候选B[^：:]*[：:]\s*(https?:\/\/[^\s；;]+)/)
    const candidateUrls = []
    if (sec.includes('候选A') && primaryUrl) candidateUrls.push({ label: '候选A', url: primaryUrl })
    if (candidateBMatch) candidateUrls.push({ label: '候选B', url: candidateBMatch[1].trim() })

    let affiliateStatus = 'unverified'
    if (candidateUrls.length > 1) affiliateStatus = 'pending-confirmation'
    else if (archiveStatus === 'historical') affiliateStatus = 'historical-unverified'
    else if (slug === 'guangsu') affiliateStatus = 'primary-active-unverified'

    // Founded year
    const yearMatch = sec.match(/(20\d{2})\s*年(?:运营|起运营|开业)/)
    const foundedYear = yearMatch ? parseInt(yearMatch[1], 10) : null

    // Basic data line
    const basicMatch = sec.match(/\*\*基础数据\*\*[：:]\s*(.+)/)
    const basicDataSummary = basicMatch ? basicMatch[1].trim() : ''

    // Coupons
    const coupons = []
    const couponBacktick = sec.match(/优惠码\s*`([^`]+)`/)
    if (couponBacktick) {
      coupons.push({ code: couponBacktick[1], status: 'unverified', note: '资料记载，现行有效性待核实' })
    } else if (slug === 'guangsu') {
      coupons.push({ code: 'AMM', status: 'unverified', note: '新人优惠码，具体折扣与适用范围待核实' })
    } else {
      const candMatch = sec.match(/优惠码候选[：:]\s*([^\r\n]+)/)
      if (candMatch) {
        const codes = candMatch[1].split(/[、,，\s（(]/).filter((c) => /^[A-Za-z0-9_-]{3,}$/.test(c))
        codes.forEach((code) => coupons.push({ code, status: 'conflicted', note: candMatch[1].trim() }))
      } else {
        const plainMatch = sec.match(/优惠码[：:]\s*([A-Za-z0-9_-]{2,})([^\r\n]*)/)
        if (plainMatch && plainMatch[1] !== '优惠码尚未核实') {
          coupons.push({
            code: plainMatch[1].trim(),
            status: 'unverified',
            note: (plainMatch[2] || '').replace(/^\s*[；;：:]/, '').trim() || '资料记载，有效性待核实'
          })
        }
      }
    }

    // Protocols
    const protocols = []
    if (/VLESS-Reality/i.test(sec)) protocols.push('VLESS-Reality')
    else if (/\bVLESS\b/i.test(sec)) protocols.push('VLESS')
    if (/\bTrojan\b/i.test(sec)) protocols.push('Trojan')
    if (/Shadowsocks/i.test(sec)) protocols.push('Shadowsocks')
    if (/Hysteria\s*2/i.test(sec)) protocols.push('Hysteria 2')

    // Lines
    const linesArr = []
    if (/\bIEPL\b/.test(sec)) linesArr.push('IEPL 专线')
    if (/\bIPLC\b/.test(sec)) linesArr.push('IPLC 专线')
    if (/\bBGP\b/.test(sec)) linesArr.push('BGP 智能调度/优化')
    if (/企业级内网专线|内网穿透专线/.test(sec)) linesArr.push('内网专线')

    // Client mode & third-party support
    let clientMode = 'unknown'
    let thirdPartySupport = { clash: 'unknown', shadowrocket: 'unknown', status: 'unknown', note: '资料未明确第三方订阅政策' }

    if (sec.includes('不提供订阅链接') || (sec.includes('专属客户端') && !sec.includes('第三方订阅') && !sec.includes('通用订阅'))) {
      if (slug === 'flycat') {
        clientMode = 'proprietary-only'
        thirdPartySupport = { clash: 'unknown', shadowrocket: 'unknown', status: 'unknown', note: '主打专属客户端登录即用；资料未明确第三方订阅政策，不自动归入 Clash 兼容榜' }
      } else if (slug === 'wuyou-link') {
        clientMode = 'proprietary-only'
        thirdPartySupport = { clash: 'conflicted', shadowrocket: 'conflicted', status: 'conflicted', note: '旧汇总“订阅无需转换”与正文专属客户端描述不一致，待核实' }
      } else {
        clientMode = 'proprietary-only'
        thirdPartySupport = { clash: 'unsupported', shadowrocket: 'unsupported', status: 'reported', note: '资料记载仅提供专属客户端下载登录，不提供第三方订阅链接' }
      }
    } else if (sec.includes('第三方订阅') || sec.includes('第三方客户端') || sec.includes('通用订阅')) {
      if (sec.includes('自研客户端') || sec.includes('自研全平台客户端')) {
        clientMode = 'both'
      } else {
        clientMode = 'third-party-only'
      }
      thirdPartySupport = {
        clash: 'reported',
        shadowrocket: sec.includes('Shadowrocket') ? 'reported' : 'conditional',
        status: 'reported',
        note: '品牌资料记载支持第三方客户端/通用订阅导入（实际订阅格式以当期面板为准）'
      }
    }

    // Highlights
    const highlights = []
    const featSection = sec.match(/### (?:品牌特征|核心特色)[^\r\n]*\r?\n([\s\S]*?)(?=\r?\n### |\r?\n---|$)/)
    if (featSection) {
      featSection[1].split(/\r?\n/).forEach((l) => {
        const m = l.match(/^\s*-\s+(.+)/)
        if (m) highlights.push(m[1].replace(/\*\*/g, '').trim())
      })
    }

    // Plans (current & historical)
    const tableBlocks = [...sec.matchAll(/### (套餐价格|历史补充套餐)[^\r\n]*\r?\n([\s\S]*?)(?=\r?\n### |\r?\n---|$)/g)]
    const brandPlanIds = []
    let planSeq = 0

    for (const tb of tableBlocks) {
      const isHistoricalTable = tb[1].includes('历史补充') || archiveStatus === 'historical'
      const tableLines = tb[2].split(/\r?\n/).filter((l) => l.trim().startsWith('|'))
      // Skip header & separator
      for (let i = 2; i < tableLines.length; i++) {
        const cols = tableLines[i].split('|').map((c) => c.trim()).filter((_, ci, arr) => ci > 0 && ci < arr.length - 1)
        if (cols.length < 5) continue
        const [planName, cycleRaw, priceRaw, trafficRaw, trafficCycleRaw] = cols
        const priceNum = parseFloat(priceRaw.replace(/[^\d.]/g, ''))
        if (Number.isNaN(priceNum)) continue

        const billingCycle = parseBillingCycle(cycleRaw)
        const trafficGb = parseTrafficGb(trafficRaw)
        const trafficCycle = parseTrafficCycle(trafficCycleRaw, billingCycle, slug)

        // Deduplicate identical brand + planName + billingCycle + price + traffic
        const dedupeKey = `${slug}|${planName}|${billingCycle}|${priceNum}|${trafficRaw}`
        if (seenPlanKeys.has(dedupeKey)) continue
        seenPlanKeys.add(dedupeKey)

        planSeq += 1
        const planId = `${slug}-${billingCycle}-${planSeq}`
        brandPlanIds.push(planId)

        const monthlyEquivalentCny =
          billingCycle === 'yearly' || billingCycle === '365-days'
            ? Number((priceNum / 12).toFixed(2))
            : billingCycle === 'quarterly'
              ? Number((priceNum / 3).toFixed(2))
              : billingCycle === 'semi-annual'
                ? Number((priceNum / 6).toFixed(2))
                : billingCycle === 'monthly'
                  ? priceNum
                  : null

        const isLimitedOrHoliday = /限时|限量|定制/.test(planName)
        const originalTerms = slug === 'guangsu' ? GUANGSU_ORIGINAL_TERMS[planName] || null : null

        allPlans.push({
          planId,
          brandId: slug,
          brandName: name,
          name: planName,
          billingCycle,
          billingCycleLabel: cycleRaw,
          priceCny: priceNum,
          currency: 'CNY',
          trafficGb,
          trafficDisplay: trafficRaw,
          trafficCycle,
          trafficCycleLabel: trafficCycleRaw,
          monthlyEquivalentCny,
          isCurrentCandidate: !isHistoricalTable && !isLimitedOrHoliday,
          isHistorical: isHistoricalTable,
          isLimitedOrCustom: isLimitedOrHoliday,
          originalTerms,
          discountRule: originalTerms?.discount || null,
          dataStatus: isHistoricalTable ? 'historical' : 'reported',
          sourceDate: isHistoricalTable ? '2026-08-09' : '2026-12-01'
        })
      }
    }

    // Speed test parsing
    const speedRecords = []
    const speedBlock = sec.match(/### 历史测速资料[\s\S]*?(?=\r?\n### |\r?\n---|$)/)
    let speedCondition = '非晚高峰（用户提供文字记录）'
    let speedDate = '2026-10-19'
    let speedNote = 'reported / unverified（用户提供的历史文字记录，原始测试证据未提供，不作为本站独立实测排名依据）'

    if (speedBlock) {
      const blockText = speedBlock[0]
      if (slug === 'lingdongyun') {
        speedDate = '2026-07-20/21'
        speedCondition = '珠海联通 9Gbps（历史第三方测试摘要）'
        speedNote = '速度够用级（20–80MB/s）、HTTPS 延迟偏高；OpenAI 各地区基本全解锁；TikTok 多失败、新/台 YT 送中。'
      } else {
        const sLines = blockText.split(/\r?\n/).filter((l) => l.trim().startsWith('|'))
        for (let i = 2; i < sLines.length; i++) {
          const cols = sLines[i].split('|').map((c) => c.trim()).filter((_, ci, arr) => ci > 0 && ci < arr.length - 1)
          if (cols.length < 3) continue
          const [region, latRaw, dlRaw] = cols
          const lat = parseFloat(latRaw.replace(/[^\d.]/g, ''))
          const dl = parseFloat(dlRaw.replace(/[^\d.]/g, ''))
          if (!Number.isNaN(lat) && !Number.isNaN(dl)) {
            speedRecords.push({ region, latencyMs: lat, downloadMbps: dl })
          }
        }
      }
    }

    // AI & Streaming availability
    const aiBlock = sec.match(/### AI 与流媒体资料[\s\S]*?(?=\r?\n### |\r?\n---|$)/)
    const supportedServices = []
    const conditionalServices = []
    if (aiBlock) {
      const supMatch = aiBlock[0].match(/-\s*支持[：:]\s*([^\r\n]+)/)
      if (supMatch && !supMatch[1].includes('待核实')) {
        supportedServices.push(...supMatch[1].split(/[、,，]/).map((s) => s.trim()).filter(Boolean))
      }
      const condMatch = aiBlock[0].match(/-\s*视节点而定[：:]\s*([^\r\n]+)/)
      if (condMatch && !condMatch[1].includes('待核实')) {
        conditionalServices.push(...condMatch[1].split(/[、,，]/).map((s) => s.trim()).filter(Boolean))
      }
    }

    // Intro / Summary
    const introMatch = sec.match(/### 介绍说明（优化稿）\s*\r?\n+([\s\S]*?)(?=\r?\n### |\r?\n---|$)/)
    const summary = introMatch ? introMatch[1].trim().replace(/\r?\n+/g, '\n') : ''

    // Line details (Guangsu / Xiaoming)
    const lineDetails = []
    if (slug === 'guangsu') {
      lineDetails.push(
        { region: '香港', providerClaim: 'Gomami 三网精品线路', status: 'reported' },
        { region: '新加坡', providerClaim: 'Gomami 三网精品线路', status: 'reported' },
        { region: '美国', providerClaim: 'DMIT 三网精品线路', status: 'reported' },
        { region: '台湾', providerClaim: 'NEBURST 三网精品线路', status: 'reported' },
        { region: '日本', providerClaim: 'NEBURST 三网精品线路', status: 'reported' }
      )
    } else if (slug === 'xiaoming-cloud') {
      lineDetails.push(
        { region: '香港', providerClaim: 'Gomami 三网精品线路', status: 'reported' },
        { region: '新加坡', providerClaim: 'Gomami 三网精品线路', status: 'reported' }
      )
    }

    // Compute entry price summary safely
    const brandPlans = allPlans.filter((p) => p.brandId === slug && !p.isHistorical)
    const monthlyPlans = brandPlans.filter((p) => p.billingCycle === 'monthly' && !p.isLimitedOrCustom).sort((a, b) => a.priceCny - b.priceCny)
    const yearlyPlans = brandPlans.filter((p) => (p.billingCycle === 'yearly' || p.billingCycle === '365-days') && !p.isLimitedOrCustom).sort((a, b) => a.priceCny - b.priceCny)
    const oneTimePlans = brandPlans.filter((p) => p.billingCycle === 'one-time').sort((a, b) => a.priceCny - b.priceCny)

    let entryPriceLabel = '待核实（未提供完整套餐表）'
    let entryPriceNote = ''
    if (monthlyPlans.length > 0 && yearlyPlans.length > 0) {
      const m = monthlyPlans[0]
      const y = yearlyPlans[0]
      entryPriceLabel = `年付 ¥${y.priceCny}（折合 ¥${y.monthlyEquivalentCny}/月） · 月付 ¥${m.priceCny}起`
      entryPriceNote = `实际付款以套餐页为准；年付实际支付 ¥${y.priceCny}`
    } else if (monthlyPlans.length > 0) {
      entryPriceLabel = `月付 ¥${monthlyPlans[0].priceCny} / ${monthlyPlans[0].trafficDisplay}`
    } else if (basicDataSummary) {
      const approx = basicDataSummary.match(/(年付约[\d.]+元\/月[^|；;]*|[\d.]+元\/月[^|；;]*)/)
      if (approx) {
        entryPriceLabel = `${approx[1].trim()}（无完整套餐表）`
        entryPriceNote = '仅提供入门摘要或年付折算约数，不得反推精确年付总价'
      }
    } else if (archiveStatus === 'historical') {
      entryPriceLabel = '历史档案（不参与当前价格榜）'
    }

    // Conflicts per brand
    const conflicts = []
    if (slug === 'breezenet') conflicts.push('旧摘要 7元/月·50GB 与详细套餐表（清风年付 ¥137/100GB、乘风月付 ¥27/200GB）存在差异，当前价格待核实。')
    if (slug === 'yinxingren') conflicts.push('旧摘要 100GB/月与详细表 144GB/月存在差异；优惠码 yxr888 / moon80 待核实。')
    if (slug === 'lingmao') conflicts.push('旧摘要 ¥19/月与详细表 Small ¥25/月存在差异；优惠码与不限时套餐说法待核实。')
    if (slug === 'flycat') conflicts.push('未明确当前第三方订阅政策，不自动归入 Clash 已确认兼容榜。')
    if (slug === 'wuyou-link') conflicts.push('旧汇总“订阅无需转换”与正文“专属客户端登录即用”存在描述冲突，第三方订阅待核实。')
    if (slug === 'u1s1') conflicts.push('旧介绍提及 1000GB 一次性包，详细套餐表无对应记录，暂不作为当前在售套餐。')
    if (slug === 'firefly') conflicts.push('存在两个候选推广链接（候选A与2026-08-09候选B），待用户确认前不自动上线跳转。')
    if (slug === 'yunjiexian') conflicts.push('存在两个候选推广链接（无Hash格式按原文保留），待用户确认前不自动上线跳转。')
    if (slug === 'xiaoming-cloud') conflicts.push('提示：365天-600G（¥20）与 365天-2000G（¥40）为全年总流量，并非每月重置。')
    if (archiveStatus === 'historical') conflicts.push('本品牌属于历史扩展档案，历史价格与推广入口不得默认当前有效。')

    const brandObj = {
      brandId: slug,
      slug,
      name,
      fileOrder,
      fileTag,
      serviceType: 'airport-subscription',
      commercialRank,
      featured,
      isPrimaryHero: slug === 'guangsu',
      archiveStatus,
      foundedYear,
      accentColor: ACCENT_COLORS[idx % ACCENT_COLORS.length],
      basicDataSummary,
      entryPriceLabel,
      entryPriceNote,
      affiliate: {
        url: candidateUrls.length > 1 ? null : primaryUrl,
        rawUrl: primaryUrl,
        status: affiliateStatus,
        canPromote: candidateUrls.length <= 1 && archiveStatus === 'active' && Boolean(primaryUrl),
        candidateUrls
      },
      coupons,
      clientMode,
      thirdPartySupport,
      protocols,
      lines: linesArr,
      lineDetails,
      nodeRegions:
        slug === 'guangsu'
          ? ['香港×20', '台湾×5', '日本×10', '新加坡×10', '美国×10', '马来西亚×2', '英国', '法国', '德国', '土耳其', '泰国', '巴西']
          : ['香港', '台湾', '日本', '新加坡', '美国'],
      paymentMethods:
        slug === 'guangsu'
          ? ['支付宝', '微信', 'USDT']
          : slug === 'edgenova'
            ? ['支付宝', '微信', 'USDT（历史资料）']
            : slug === 'lingdongyun'
              ? ['支付宝', 'USDT（历史资料）']
              : ['待核实'],
      highlights,
      planIds: brandPlanIds,
      planCount: brandPlanIds.length,
      speedTest: {
        date: speedDate,
        condition: speedCondition,
        status: speedRecords.length > 0 ? 'reported' : 'unverified',
        records: speedRecords,
        summaryNote: speedNote
      },
      availability: {
        supported: supportedServices,
        conditional: conditionalServices,
        status: supportedServices.length > 0 ? 'reported' : 'unverified',
        note: '基于品牌资料记载，非本站独立全节点实测，实际可用性随节点 IP 与平台风控变化。'
      },
      summary,
      conflicts,
      sourceRef: `推广机场品牌清单.txt (#${String(fileOrder).padStart(2, '0')})${slug === 'guangsu' ? ' + 主推光速云品牌信息.txt' : ''}`,
      updatedAt: '2026-12-01'
    }

    brands.push(brandObj)
    affiliates.push({
      brandId: slug,
      brandName: name,
      commercialRank,
      url: brandObj.affiliate.url,
      rawUrl: primaryUrl,
      status: affiliateStatus,
      canPromote: brandObj.affiliate.canPromote,
      candidateUrls,
      rel: 'nofollow sponsored noopener',
      target: '_blank'
    })
  })

  return { brands, allPlans, affiliates }
}

function buildVpnBrands() {
  return [
    {
      brandId: 'proton-vpn',
      slug: 'proton-vpn',
      name: 'Proton VPN',
      serviceType: 'consumer-vpn',
      serviceTypeLabel: '个人商业 VPN',
      operator: 'Proton AG',
      jurisdiction: '瑞士（Swiss Privacy Jurisdiction）',
      officialUrl: 'https://protonvpn.com/',
      freeTier: {
        available: true,
        summary: '提供官方免费版（不限流量，但节点国家数量、同时连接设备数及部分高级功能受限，以官网当期条款为准）'
      },
      pricingModel: '订阅制（月付 / 1年 / 2年），首期优惠价与续费价通常不同',
      firstTermPrice: '按官网当期活动（USD/EUR 计价，待核实实时汇率）',
      renewalPrice: '通常按官网标准原价续费，明显高于首期促销价',
      deviceLimit: '付费版通常支持多设备同时登录（具体上限以官网方案为准）',
      protocols: ['WireGuard', 'OpenVPN', 'Stealth'],
      splitTunneling: '部分平台原生客户端支持（如 Windows / Android）',
      privacyPolicy: '公开无日志政策声明（瑞士法律管辖）',
      independentAudit: '公开第三方独立安全审计报告（以官方公布最新年份与审计范围为准）',
      refundPolicy: '官方通常提供 30 天退款保障（需核对购买渠道如官网 vs App Store）',
      knownLimitations: [
        '在高度受限网络环境下的直连可用性高度依赖网络运营商与当期协议抗封锁能力，不保证随时可直连',
        '免费版节点选择受限，高峰期负载与速度波动明显',
        '续费价格显著高于首期活动价'
      ],
      performanceEvidence: { status: 'unverified', note: '本站未发布独立跨国实测数据，不将机场测速套用于 Proton VPN' },
      suitableFor: ['重视瑞士隐私管辖与开源透明度的用户', '需要官方免费基础加密隧道进行海外公共 Wi-Fi 防护的用户'],
      notSuitableFor: ['高度依赖低延迟 IEPL/IPLC 专线跨境访问的用户', '希望自定义 Clash/Mihomo 细粒度分流规则的用户'],
      dataStatus: 'reported',
      updatedAt: '2026-12-01'
    },
    {
      brandId: 'nordvpn',
      slug: 'nordvpn',
      name: 'NordVPN',
      serviceType: 'consumer-vpn',
      serviceTypeLabel: '个人商业 VPN',
      operator: 'Nord Security',
      jurisdiction: '巴拿马',
      officialUrl: 'https://nordvpn.com/',
      freeTier: { available: false, summary: '无长期免费版（通常仅提供付费订阅及官方退款期）' },
      pricingModel: '多档订阅制（Basic / Plus / Complete 等），1年/2年首期折扣较大，续费恢复标准价',
      firstTermPrice: '按官网当期促销（USD 计价，待核实实时汇率）',
      renewalPrice: '续费价格显著高于首期优惠价，建议订阅前关闭自动续费或核算 24 个月总成本',
      deviceLimit: '官方付费方案支持多台设备同时连接（以官网当期说明为准）',
      protocols: ['NordLynx (基于 WireGuard)', 'OpenVPN', 'NordWhisper'],
      splitTunneling: 'Windows / Android 等平台支持应用级分流',
      privacyPolicy: '公开无日志政策声明',
      independentAudit: '曾多次公布第三方无日志与基础设施审计摘要（以官方公告范围为准）',
      refundPolicy: '官网直接购买通常提供 30 天退款保证',
      knownLimitations: [
        '传统商业 VPN 协议在部分严格审查地区连接不稳定，并非专为中国大陆跨境专线优化',
        '首年低价与次年高额自动续费落差大',
        '不支持导入 Clash / Shadowrocket 通用机场订阅'
      ],
      performanceEvidence: { status: 'unverified', note: '无本站独立实测数据' },
      suitableFor: ['海外常驻用户、跨国出差隐私加密与海外流媒体切换需求'],
      notSuitableFor: ['需要国内三网直连专线低延迟与灵活按月流量计费的用户'],
      dataStatus: 'reported',
      updatedAt: '2026-12-01'
    },
    {
      brandId: 'urban-vpn',
      slug: 'urban-vpn',
      name: 'Urban VPN',
      serviceType: 'consumer-vpn',
      serviceTypeLabel: '个人免费/商业 VPN（P2P 架构警示）',
      operator: 'Urban Cyber Security Inc.',
      jurisdiction: '美国/公开条款为准',
      officialUrl: 'https://www.urban-vpn.com/',
      freeTier: { available: true, summary: '桌面端与浏览器扩展提供免费版本，移动端含付费订阅' },
      pricingModel: '免费增值模式（Freemium）',
      firstTermPrice: '桌面/浏览器扩展免费；移动端按应用商店订阅价',
      renewalPrice: '以对应应用商店订阅条款为准',
      deviceLimit: '按平台与账号策略',
      protocols: ['OpenVPN / 浏览器代理扩展（按平台不同）'],
      splitTunneling: '有限支持',
      privacyPolicy: '需高度注意：免费 P2P/住宅共享网络模式通常涉及带宽共享与数据收集条款',
      independentAudit: '未见权威独立无日志审计证据',
      refundPolicy: '以应用商店或官网条款为准',
      knownLimitations: [
        '免费 P2P 架构可能将用户设备作为他人流量出口，存在显著隐私与法律连带风险',
        '速度与节点稳定性不可控，不建议用于敏感账号登录或金融/办公场景'
      ],
      performanceEvidence: { status: 'unverified', note: '无本站独立实测数据' },
      suitableFor: ['仅限非敏感公开网页的临时 IP 切换研究（需充分理解 P2P 风险）'],
      notSuitableFor: ['办公、支付、隐私保护、长期稳定跨境连接及 AI 账号高频使用'],
      dataStatus: 'reported',
      updatedAt: '2026-12-01'
    },
    {
      brandId: 'lantern',
      slug: 'lantern',
      name: 'Lantern（蓝灯）',
      serviceType: 'consumer-vpn',
      serviceTypeLabel: '个人翻墙/代理 VPN',
      operator: 'Brave New Software Project, Inc.',
      jurisdiction: '美国',
      officialUrl: 'https://lantern.io/',
      freeTier: { available: true, summary: '提供有限高速流量的免费版，超出后限速' },
      pricingModel: '免费版 + Pro 专业版（1年/2年付费订阅）',
      firstTermPrice: '按官方客户端/官网当期标价（待核实）',
      renewalPrice: '按官方续费标价',
      deviceLimit: 'Pro 版支持多台设备（以官网说明为准）',
      protocols: ['自研混合代理传输协议'],
      splitTunneling: '客户端内置基础智能分流',
      privacyPolicy: '以官方隐私政策为准',
      independentAudit: '开源组件可见，整体商业服务无定期全量独立隐私审计',
      refundPolicy: '以官方最新支持条款为准',
      knownLimitations: [
        '免费版流量额度较低且高峰期容易限速或断连',
        '节点可控性与自定义规则能力远弱于 Clash/Mihomo 机场生态'
      ],
      performanceEvidence: { status: 'unverified', note: '无本站独立实测数据' },
      suitableFor: ['仅需极简客户端、偶尔查阅基础海外资料的轻度用户'],
      notSuitableFor: ['需要 4K 流媒体、大流量下载、精准规则分流或多地区原生 IP 的用户'],
      dataStatus: 'reported',
      updatedAt: '2026-12-01'
    },
    {
      brandId: 'laowang-vpn',
      slug: 'laowang-vpn',
      name: '老王VPN',
      serviceType: 'consumer-vpn',
      serviceTypeLabel: '免费广告型移动端 VPN（高风险警示）',
      operator: '主体不透明（无公开可核实企业主体）',
      jurisdiction: '未公开',
      officialUrl: '无统一可核实官网（第三方渠道仿冒包极多）',
      freeTier: { available: true, summary: '主打免费使用，常伴随广告展示' },
      pricingModel: '广告变现 / 免费模式',
      firstTermPrice: '免费（隐性隐私与安全成本高）',
      renewalPrice: '不适用',
      deviceLimit: '通常以移动端为主',
      protocols: ['未公开透明说明'],
      splitTunneling: '不支持或极简',
      privacyPolicy: '缺少可核实的独立隐私政策与安全审计',
      independentAudit: '无',
      refundPolicy: '不适用',
      knownLimitations: [
        '运营主体不透明，免费商业模式存在数据采集与广告追踪风险',
        '搜索引擎中存在大量山寨 APK 与恶意安装包',
        '节点拥挤、稳定性差，不适合任何重要账号或长期使用'
      ],
      performanceEvidence: { status: 'unverified', note: '不建议作为主力工具，本站仅做风险科普归档' },
      suitableFor: ['无推荐长期使用场景'],
      notSuitableFor: ['所有涉及隐私安全、工作账号、AI 订阅、金融支付及稳定连接的用户'],
      dataStatus: 'reported',
      updatedAt: '2026-12-01'
    },
    {
      brandId: 'ant-accelerator',
      slug: 'ant-accelerator',
      name: '蚂蚁加速器',
      serviceType: 'network-accelerator',
      serviceTypeLabel: '网络加速服务（非标准商业 VPN）',
      operator: '主体信息待核实（市面存在同名仿冒应用）',
      jurisdiction: '未明确公开',
      officialUrl: '待核实（谨防假冒下载站）',
      freeTier: { available: true, summary: '常见每日签到/限时免费或付费 VIP 模式（不同版本差异大）' },
      pricingModel: '签到限时免费 + 会员订阅',
      firstTermPrice: '按客户端当期展示（待核实）',
      renewalPrice: '待核实',
      deviceLimit: '通常限单设备或按 VIP 档位',
      protocols: ['专属封装协议（未公开）'],
      splitTunneling: '基础模式切换',
      privacyPolicy: '公开透明度低',
      independentAudit: '无',
      refundPolicy: '待核实',
      knownLimitations: [
        '“加速器”类产品与标准机场订阅或国际审计 VPN 在协议透明度和隐私保障上差异极大',
        '同名山寨应用多，下载渠道风险高',
        '不支持第三方开源客户端与自定义规则'
      ],
      performanceEvidence: { status: 'unverified', note: '无本站独立实测数据' },
      suitableFor: ['仅限了解其与机场/国际VPN差异的搜索对比读者'],
      notSuitableFor: ['需要透明协议、开源客户端、多设备及明确隐私条款的用户'],
      dataStatus: 'reported',
      updatedAt: '2026-12-01'
    },
    {
      brandId: 'radmin-vpn',
      slug: 'radmin-vpn',
      name: 'Radmin VPN',
      serviceType: 'virtual-lan',
      serviceTypeLabel: '虚拟局域网工具（非翻墙/非机场替代）',
      operator: 'Famatech Corp.',
      jurisdiction: '公开商业软件厂商',
      officialUrl: 'https://www.radmin-vpn.com/',
      freeTier: { available: true, summary: '官方提供免费虚拟局域网组网功能' },
      pricingModel: '免费软件',
      firstTermPrice: '免费',
      renewalPrice: '免费',
      deviceLimit: '支持多台 Windows 电脑组成虚拟局域网',
      protocols: ['虚拟局域网隧道（LAN 组网）'],
      splitTunneling: '仅用于局域网互联，不代理公网跨境出口',
      privacyPolicy: '按 Famatech 官方条款',
      independentAudit: '非面向匿名翻墙的商业 VPN',
      refundPolicy: '不适用',
      knownLimitations: [
        'Radmin VPN 是游戏联机与局域网远程组网工具，不能替代机场订阅或商业翻墙 VPN',
        '不提供香港/日本/美国等公网跨境出口节点'
      ],
      performanceEvidence: { status: 'unverified', note: '属于不同产品品类，不与机场测速做横向排名' },
      suitableFor: ['Windows 玩家局域网联机（如 Minecraft/泰拉瑞亚）、异地局域网文件共享与远程桌面'],
      notSuitableFor: ['访问海外流媒体、ChatGPT/Claude 等跨境公网代理需求'],
      dataStatus: 'verified',
      updatedAt: '2026-12-01'
    },
    {
      brandId: 'forticlient-vpn',
      slug: 'forticlient-vpn',
      name: 'FortiClient VPN',
      serviceType: 'enterprise-vpn',
      serviceTypeLabel: '企业远程接入 VPN（非个人翻墙工具）',
      operator: 'Fortinet, Inc.',
      jurisdiction: '美国（上市网络安全企业）',
      officialUrl: 'https://www.fortinet.com/support/product-downloads',
      freeTier: { available: true, summary: 'FortiClient VPN-only 客户端可免费下载，但必须连接企业自建 FortiGate 防火墙' },
      pricingModel: '免费客户端 + 企业级 FortiGate 硬件/授权体系',
      firstTermPrice: '客户端本身免费（需企业提供网关与账号）',
      renewalPrice: '企业级授权按组织采购',
      deviceLimit: '由企业 IT 管理员策略控制',
      protocols: ['IPsec VPN', 'SSL VPN'],
      splitTunneling: '由企业 FortiGate 策略决定',
      privacyPolicy: '企业级合规与审计日志策略（面向组织管控，非个人匿名）',
      independentAudit: '企业安全产品体系',
      refundPolicy: '企业采购合同为准',
      knownLimitations: [
        '仅用于员工远程安全接入公司内网，不自带任何公共出口节点',
        '个人用户无法仅靠安装 FortiClient 实现跨境代理或解锁流媒体'
      ],
      performanceEvidence: { status: 'unverified', note: '企业内网工具，不与个人机场或消费级 VPN 互替' },
      suitableFor: ['使用 Fortinet FortiGate 防火墙的企业员工远程办公'],
      notSuitableFor: ['个人消费者选购翻墙机场或个人商业 VPN'],
      dataStatus: 'verified',
      updatedAt: '2026-12-01'
    }
  ]
}

function buildClients() {
  return [
    {
      clientId: 'clash-verge-rev',
      name: 'Clash Verge Rev',
      category: 'third-party',
      platforms: ['Windows', 'macOS', 'Linux'],
      architectures: ['x64', 'ARM64 (Apple Silicon / Windows ARM)'],
      cores: ['Mihomo (Clash.Meta)'],
      protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria 2', 'TUIC', 'WireGuard'],
      configFormats: ['Clash YAML'],
      pricingModel: '免费开源',
      maintenanceStatus: '活跃维护',
      officialUrl: 'https://github.com/clash-verge-rev/clash-verge-rev',
      downloadChannel: 'GitHub Releases',
      highlights: 'Mihomo 内核、订阅管理、规则分流、TUN 模式，兼顾新手与进阶桌面用户',
      securityNotice: '请仅从官方 GitHub Releases 下载，macOS 区分 Intel 与 Apple Silicon 安装包。',
      lastVerified: '2026-12-01'
    },
    {
      clientId: 'v2rayn',
      name: 'v2rayN',
      category: 'third-party',
      platforms: ['Windows', 'macOS', 'Linux'],
      architectures: ['x64', 'ARM64'],
      cores: ['Xray-core', 'sing-box', 'Mihomo'],
      protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria 2', 'WireGuard'],
      configFormats: ['节点分享链接', '通用订阅', 'sing-box JSON'],
      pricingModel: '免费开源',
      maintenanceStatus: '活跃维护',
      officialUrl: 'https://github.com/2dust/v2rayN',
      downloadChannel: 'GitHub Releases',
      highlights: '老牌多核心桌面代理客户端，支持 Xray/sing-box 多内核与细致节点管理',
      securityNotice: '注意区分 SelfContained 与依赖 .NET 运行时的压缩包版本。',
      lastVerified: '2026-12-01'
    },
    {
      clientId: 'flclash',
      name: 'FlClash',
      category: 'third-party',
      platforms: ['Windows', 'Android', 'macOS', 'Linux'],
      architectures: ['x64', 'ARM64', 'arm64-v8a'],
      cores: ['Mihomo'],
      protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria 2'],
      configFormats: ['Clash YAML'],
      pricingModel: '免费开源',
      maintenanceStatus: '活跃维护',
      officialUrl: 'https://github.com/chen08209/FlClash',
      downloadChannel: 'GitHub Releases',
      highlights: '基于 Flutter 的跨平台 Mihomo 客户端，界面简洁、多端体验一致',
      securityNotice: '从官方 GitHub 仓库获取对应架构安装包。',
      lastVerified: '2026-12-01'
    },
    {
      clientId: 'clash-nyanpasu',
      name: 'Clash Nyanpasu',
      category: 'third-party',
      platforms: ['Windows', 'macOS', 'Linux'],
      architectures: ['x64', 'ARM64'],
      cores: ['Mihomo', 'Clash Premium (历史)', 'Clash-rs'],
      protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria 2'],
      configFormats: ['Clash YAML'],
      pricingModel: '免费开源',
      maintenanceStatus: '活跃维护',
      officialUrl: 'https://github.com/libnyanpasu/clash-nyanpasu',
      downloadChannel: 'GitHub Releases',
      highlights: '现代化 Clash 图形界面，主打配置增强与多内核切换',
      securityNotice: '进阶配置合并功能建议先备份原始订阅配置。',
      lastVerified: '2026-12-01'
    },
    {
      clientId: 'hiddify',
      name: 'Hiddify',
      category: 'third-party',
      platforms: ['Windows', 'Android', 'iOS', 'macOS', 'Linux'],
      architectures: ['x64', 'ARM64', 'arm64-v8a'],
      cores: ['sing-box'],
      protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria 2', 'TUIC', 'WireGuard'],
      configFormats: ['通用订阅', 'Clash YAML', 'sing-box JSON'],
      pricingModel: '免费开源',
      maintenanceStatus: '活跃维护',
      officialUrl: 'https://github.com/hiddify/hiddify-app',
      downloadChannel: 'GitHub / 应用商店',
      highlights: '多协议自动节点选择、兼容多种订阅格式，跨全平台且新手友好',
      securityNotice: 'iOS 地区上架情况随 App Store 区域变化。',
      lastVerified: '2026-12-01'
    },
    {
      clientId: 'karing',
      name: 'Karing',
      category: 'third-party',
      platforms: ['Windows', 'Android', 'iOS', 'macOS', 'Linux'],
      architectures: ['x64', 'ARM64'],
      cores: ['sing-box'],
      protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria 2', 'TUIC'],
      configFormats: ['Clash YAML', 'sing-box', '通用订阅'],
      pricingModel: '免费',
      maintenanceStatus: '活跃维护',
      officialUrl: 'https://github.com/KaringX/karing',
      downloadChannel: 'GitHub / App Store',
      highlights: 'sing-box 系全平台客户端，主打多订阅整合与新手向路由配置',
      securityNotice: 'iOS 端需使用非中国大陆区 Apple ID 下载。',
      lastVerified: '2026-12-01'
    },
    {
      clientId: 'clash-mi',
      name: 'Clash Mi',
      category: 'third-party',
      platforms: ['Windows', 'Android', 'iOS', 'macOS', 'Linux'],
      architectures: ['x64', 'ARM64'],
      cores: ['Mihomo'],
      protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria 2'],
      configFormats: ['Clash YAML'],
      pricingModel: '免费',
      maintenanceStatus: '活跃维护',
      officialUrl: 'https://github.com/KaringX/clashmi',
      downloadChannel: 'GitHub / App Store',
      highlights: '全平台 Mihomo 图形客户端，支持标准 Clash YAML 配置',
      securityNotice: '确认与所用机场订阅协议一致。',
      lastVerified: '2026-12-01'
    },
    {
      clientId: 'mihomo-party',
      name: 'Mihomo Party',
      category: 'third-party',
      platforms: ['Windows', 'macOS', 'Linux'],
      architectures: ['x64', 'ARM64'],
      cores: ['Mihomo'],
      protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria 2'],
      configFormats: ['Clash YAML'],
      pricingModel: '免费开源',
      maintenanceStatus: '需核实最新维护状态',
      officialUrl: 'https://github.com/mihomo-party-org/mihomo-party',
      downloadChannel: 'GitHub（需核实仓库活跃度）',
      highlights: 'Mihomo 配置与分流管理，适合历史教程与配置迁移场景',
      securityNotice: '资料明确提示应单独关注其维护状态，不宜未经核实就标为首选。',
      lastVerified: '2026-12-01'
    },
    {
      clientId: 'v2rayng',
      name: 'v2rayNG',
      category: 'third-party',
      platforms: ['Android'],
      architectures: ['arm64-v8a', 'armeabi-v7a', 'universal'],
      cores: ['Xray-core'],
      protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria 2', 'WireGuard'],
      configFormats: ['节点链接', '通用订阅'],
      pricingModel: '免费开源',
      maintenanceStatus: '活跃维护',
      officialUrl: 'https://github.com/2dust/v2rayNG',
      downloadChannel: 'GitHub Releases',
      highlights: 'Android 端最常用的 Xray 系开源客户端，轻量稳定、支持订阅导入',
      securityNotice: '优先下载 arm64-v8a 官方签名包，避免第三方修改版。',
      lastVerified: '2026-12-01'
    },
    {
      clientId: 'clash-meta-android',
      name: 'Clash Meta for Android',
      category: 'third-party',
      platforms: ['Android'],
      architectures: ['arm64-v8a', 'universal'],
      cores: ['Mihomo (Clash.Meta)'],
      protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria 2'],
      configFormats: ['Clash YAML'],
      pricingModel: '免费开源',
      maintenanceStatus: '维护活跃度中等（可选 FlClash 替代）',
      officialUrl: 'https://github.com/MetaCubeX/ClashMetaForAndroid',
      downloadChannel: 'GitHub Releases',
      highlights: '安卓端 Mihomo 规则代理客户端，经典 Clash 配置兼容',
      securityNotice: '注意勿与已停更的原版 Clash for Android 混淆。',
      lastVerified: '2026-12-01'
    },
    {
      clientId: 'nekobox-android',
      name: 'NekoBox for Android',
      category: 'third-party',
      platforms: ['Android'],
      architectures: ['arm64-v8a'],
      cores: ['sing-box'],
      protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria 2', 'TUIC'],
      configFormats: ['通用订阅', 'sing-box JSON'],
      pricingModel: '免费开源',
      maintenanceStatus: '维护资源有限',
      officialUrl: 'https://github.com/MatsuriDayo/NekoBoxForAndroid',
      downloadChannel: '仅限官方 GitHub Releases',
      highlights: '面向进阶用户的 sing-box 安卓客户端',
      securityNotice: '重要警告：官方明确提醒切勿下载已被第三方控制的 Google Play 同名版本！',
      lastVerified: '2026-12-01'
    },
    {
      clientId: 'sing-box',
      name: 'sing-box 官方客户端 (SFA / SFI / SFM)',
      category: 'third-party',
      platforms: ['Android', 'iOS', 'macOS', 'Linux'],
      architectures: ['ARM64', 'x64'],
      cores: ['sing-box'],
      protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria 2', 'TUIC', 'WireGuard'],
      configFormats: ['原生 sing-box JSON'],
      pricingModel: '免费开源',
      maintenanceStatus: '官方活跃维护',
      officialUrl: 'https://sing-box.sagernet.org/',
      downloadChannel: '官方文档 / App Store / GitHub',
      highlights: 'sing-box 官方跨平台客户端体系（SFA/SFI/SFM），适合原生 JSON 配置文件',
      securityNotice: '对新手配置门槛较高，通常需机场提供原生 sing-box 订阅。',
      lastVerified: '2026-12-01'
    },
    {
      clientId: 'shadowrocket',
      name: 'Shadowrocket（小火箭）',
      category: 'third-party',
      platforms: ['iOS'],
      architectures: ['ARM64 (iPhone / iPad)'],
      cores: ['自研多协议内核'],
      protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria 2', 'WireGuard'],
      configFormats: ['通用订阅', 'Shadowrocket 配置', '节点链接'],
      pricingModel: '买断付费（美区 App Store 标价，以实际地区商店为准）',
      maintenanceStatus: '活跃维护',
      officialUrl: 'https://apps.apple.com/us/app/shadowrocket/id932747118',
      downloadChannel: '非国区 App Store',
      highlights: 'iOS 生态最普及的规则代理客户端，支持几乎所有机场订阅与流量请求查看',
      securityNotice: '付费应用，需使用海外 Apple ID 购买正版，切勿在系统设置登录来路不明的共享 ID。',
      lastVerified: '2026-12-01'
    },
    {
      clientId: 'stash',
      name: 'Stash',
      category: 'third-party',
      platforms: ['iOS', 'macOS'],
      architectures: ['ARM64'],
      cores: ['Clash 兼容内核'],
      protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria 2'],
      configFormats: ['Clash YAML'],
      pricingModel: '买断付费（以 App Store 当期价格为准）',
      maintenanceStatus: '活跃维护',
      officialUrl: 'https://stash.wiki/',
      downloadChannel: '非国区 App Store',
      highlights: 'iOS 上高度兼容 Clash YAML 规则、策略组与覆写功能的商业客户端',
      securityNotice: '付费应用，适合已有成熟 Clash 配置的苹果生态用户。',
      lastVerified: '2026-12-01'
    },
    {
      clientId: 'quantumult-x',
      name: 'Quantumult X（圈 X）',
      category: 'third-party',
      platforms: ['iOS'],
      architectures: ['ARM64'],
      cores: ['自研内核'],
      protocols: ['VMess', 'Trojan', 'Shadowsocks', 'VLESS (按版本支持)'],
      configFormats: ['Quantumult X 配置 / 节点订阅'],
      pricingModel: '买断付费（美区 App Store）',
      maintenanceStatus: '商业维护',
      officialUrl: 'https://apps.apple.com/us/app/quantumult-x/id1443988620',
      downloadChannel: '非国区 App Store',
      highlights: '主打强大规则分流、HTTP 请求重写、脚本与 DNS 自定义的进阶 iOS 工具',
      securityNotice: '配置语法独立，新手上手门槛高于 Shadowrocket。',
      lastVerified: '2026-12-01'
    },
    {
      clientId: 'surge',
      name: 'Surge 5 / Surge Mac',
      category: 'third-party',
      platforms: ['iOS', 'macOS'],
      architectures: ['ARM64', 'Intel / Apple Silicon'],
      cores: ['自研高级网络内核'],
      protocols: ['VMess', 'Trojan', 'Shadowsocks', 'Hysteria 2', 'WireGuard'],
      configFormats: ['Surge 配置'],
      pricingModel: '付费买断 + 应用内购买 / Mac 授权',
      maintenanceStatus: '商业活跃维护',
      officialUrl: 'https://nssurge.com/',
      downloadChannel: 'App Store / 官网',
      highlights: '面向开发者与专业用户的网络调试、流量分析与规则代理旗舰工具',
      securityNotice: '定位专业网络工具，价格较高，普通翻墙用户通常无需购买。',
      lastVerified: '2026-12-01'
    },
    {
      clientId: 'streisand',
      name: 'Streisand',
      category: 'third-party',
      platforms: ['iOS'],
      architectures: ['ARM64'],
      cores: ['Xray / sing-box 系'],
      protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria 2'],
      configFormats: ['通用订阅', '节点链接'],
      pricingModel: '免费（以 App Store 当期条款为准）',
      maintenanceStatus: '持续维护',
      officialUrl: 'https://apps.apple.com/app/streisand/id6450534064',
      downloadChannel: '非国区 App Store',
      highlights: 'iOS 免费多协议客户端，支持 VLESS/VMess/Trojan/Hysteria',
      securityNotice: '需非国区 Apple ID 下载。',
      lastVerified: '2026-12-01'
    },
    {
      clientId: 'potatso',
      name: 'Potatso',
      category: 'third-party',
      platforms: ['iOS'],
      architectures: ['ARM64'],
      cores: ['轻量代理内核'],
      protocols: ['Shadowsocks', 'SSR', 'SOCKS', 'HTTP(S)'],
      configFormats: ['基础节点配置'],
      pricingModel: '免费/内购（以商店为准）',
      maintenanceStatus: '功能偏基础',
      officialUrl: 'https://apps.apple.com/',
      downloadChannel: '非国区 App Store（具体包名以商店为准）',
      highlights: '基础协议入门客户端，支持 Shadowsocks/SOCKS/HTTP',
      securityNotice: '不支持 VLESS/Hysteria 2 等新协议，选购前需核对机场协议。',
      lastVerified: '2026-12-01'
    },
    {
      clientId: 'oneclick',
      name: 'OneClick',
      category: 'third-party',
      platforms: ['iOS'],
      architectures: ['ARM64'],
      cores: ['轻量多协议内核'],
      protocols: ['VMess', 'Shadowsocks', 'Trojan'],
      configFormats: ['订阅链接'],
      pricingModel: '免费',
      maintenanceStatus: '轻量维护',
      officialUrl: 'https://apps.apple.com/',
      downloadChannel: '非国区 App Store',
      highlights: '操作简单的 iOS 免费客户端，支持 VMess/SS/Trojan 订阅导入',
      securityNotice: '确认机场是否支持对应协议。',
      lastVerified: '2026-12-01'
    },
    {
      clientId: 'v2raya',
      name: 'v2rayA',
      category: 'third-party',
      platforms: ['Linux', 'OpenWrt'],
      architectures: ['x64', 'ARM64', 'ARMv7'],
      cores: ['Xray-core', 'v2ray-core'],
      protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks'],
      configFormats: ['通用订阅', '节点链接'],
      pricingModel: '免费开源',
      maintenanceStatus: '活跃维护',
      officialUrl: 'https://v2raya.org/',
      downloadChannel: 'GitHub / Linux 仓库',
      highlights: '提供 Web 控制面板与透明代理，适合无桌面环境的 Linux 服务器或网关',
      securityNotice: '开放 Web 管理端口时切勿暴露到公网。',
      lastVerified: '2026-12-01'
    },
    {
      clientId: 'openclash',
      name: 'OpenClash',
      category: 'third-party',
      platforms: ['OpenWrt'],
      architectures: ['x86_64', 'ARM64', 'MIPS'],
      cores: ['Mihomo (Clash.Meta)'],
      protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria 2'],
      configFormats: ['Clash YAML'],
      pricingModel: '免费开源',
      maintenanceStatus: '活跃维护',
      officialUrl: 'https://github.com/vernesong/OpenClash',
      downloadChannel: 'GitHub Releases / OpenWrt 源',
      highlights: 'OpenWrt 生态最成熟的透明代理插件，适合家庭多设备全屋分流',
      securityNotice: '安装前需确认 OpenWrt 版本、防火墙（iptables vs nftables）与存储空间。',
      lastVerified: '2026-12-01'
    },
    {
      clientId: 'passwall2',
      name: 'PassWall2',
      category: 'third-party',
      platforms: ['OpenWrt'],
      architectures: ['x86_64', 'ARM64'],
      cores: ['Xray-core', 'sing-box'],
      protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria 2'],
      configFormats: ['通用订阅', '节点链接'],
      pricingModel: '免费开源',
      maintenanceStatus: '活跃维护',
      officialUrl: 'https://github.com/xiaorouji/openwrt-passwall2',
      downloadChannel: 'GitHub Releases',
      highlights: '基于 Xray/sing-box 的 OpenWrt 路由代理工具，支持灵活分流与访问控制',
      securityNotice: '需匹配路由器 CPU 架构与内核依赖。',
      lastVerified: '2026-12-01'
    },
    {
      clientId: 'nikki',
      name: 'Nikki',
      category: 'third-party',
      platforms: ['OpenWrt'],
      architectures: ['x86_64', 'ARM64'],
      cores: ['Mihomo'],
      protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria 2'],
      configFormats: ['Clash YAML'],
      pricingModel: '免费开源',
      maintenanceStatus: '活跃维护',
      officialUrl: 'https://github.com/nikkinikki-org/OpenWrt-nikki',
      downloadChannel: 'GitHub Releases',
      highlights: '面向新版 OpenWrt 的轻量 Mihomo 透明代理方案',
      securityNotice: '项目明确要求 OpenWrt 24.10 及以上版本。',
      lastVerified: '2026-12-01'
    },
    {
      clientId: 'homeproxy',
      name: 'HomeProxy',
      category: 'third-party',
      platforms: ['OpenWrt'],
      architectures: ['x86_64', 'ARM64'],
      cores: ['sing-box'],
      protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria 2', 'TUIC'],
      configFormats: ['sing-box / 订阅导入'],
      pricingModel: '免费开源',
      maintenanceStatus: '活跃维护',
      officialUrl: 'https://github.com/immortalwrt/homeproxy',
      downloadChannel: 'GitHub / ImmortalWrt 源',
      highlights: '基于 sing-box 的现代 OpenWrt 路由代理管理界面',
      securityNotice: '确认路由器防火墙为 fw4/nftables 架构。',
      lastVerified: '2026-12-01'
    }
  ]
}

function buildCompatibility(brands) {
  return brands.map((b) => ({
    brandId: b.brandId,
    brandName: b.name,
    serviceType: b.serviceType,
    clientMode: b.clientMode,
    proprietaryClient: b.clientMode === 'both' || b.clientMode === 'proprietary-only' ? 'reported' : 'unknown',
    clashVergeRev: b.thirdPartySupport.clash,
    shadowrocket: b.thirdPartySupport.shadowrocket,
    v2rayN: b.thirdPartySupport.clash === 'reported' ? 'conditional' : b.thirdPartySupport.clash,
    openClash: b.thirdPartySupport.clash === 'reported' ? 'conditional' : b.thirdPartySupport.clash,
    protocols: b.protocols.length ? b.protocols : ['待核实'],
    statusNote: b.thirdPartySupport.note
  }))
}

function buildGeoFacts() {
  return [
    {
      factId: 'GEO-001',
      question: '什么是机场VPN？机场是否就是传统VPN？',
      answer: '“机场VPN”是中文搜索中的常见合并称呼，但两者属于不同网络服务体系。机场订阅服务基于 VLESS、Trojan、Shadowsocks、Hysteria 2 等代理协议，按流量或套餐周期销售多地区节点，常配合 Clash、Shadowrocket 或专属客户端实现精细规则分流；传统商业 VPN（如 Proton VPN、NordVPN）通常基于 WireGuard/OpenVPN 建立系统级加密隧道，以官方原生客户端和隐私管辖条款为核心卖点。',
      evidenceStatus: 'verified',
      updatedAt: '2026-12-01'
    },
    {
      factId: 'GEO-002',
      question: '机场和VPN哪个更适合新手？',
      answer: '取决于使用环境与操作习惯。如果追求下载登录即用、不想研究订阅链接和规则配置，可优先考虑提供全平台自研客户端的机场（如光速云、暮光加速、飞猫云）或海外环境下使用传统商业 VPN；若处于跨境直连优化需求强的场景，支持自研客户端与第三方订阅双模式的机场通常更灵活。',
      evidenceStatus: 'verified',
      updatedAt: '2026-12-01'
    },
    {
      factId: 'GEO-003',
      question: '光速云一年多少钱？是否支持第三方客户端？',
      answer: '根据 2026-12-01 品牌档案，光速云轻量版年付实际付款为 ¥99/年（69GB/月，折合 ¥8.25/月，资料注明不打折，不能按月单独购买）；月付极速版为 ¥25/月（168GB/月）；另有 ¥147 一次性 247GB 永久套餐。光速云同时提供自研客户端并支持 Clash、Shadowrocket 第三方订阅导入。现行价格与优惠码 AMM 适用范围以官网下单页为准。',
      evidenceStatus: 'reported',
      updatedAt: '2026-12-01'
    },
    {
      factId: 'GEO-004',
      question: '不限时机场套餐是什么意思？等于永久可用吗？',
      answer: '不限时（一次性）流量套餐指所购总流量（例如 100GB、247GB）没有每月清零限制，用完为止，非常适合低频使用或作为备用线路。但“不限时/永久套餐”仅指流量无固定过期日，绝不等于服务商承诺永久运营，仍需评估品牌存续与消费风险。',
      evidenceStatus: 'verified',
      updatedAt: '2026-12-01'
    },
    {
      factId: 'GEO-005',
      question: '机场与VPN的使用成本怎么比较？',
      answer: '比较两类服务时不能只看折算月价，而应计算 12 个月与 24 个月的实际总支出。机场多按人民币计价、按月/年流量分级，入门年付多在 ¥79–¥137/年区间；国际商业 VPN 多按美元/欧元计价，首期促销价低但续费常恢复高额原价。',
      evidenceStatus: 'verified',
      updatedAt: '2026-12-01'
    },
    {
      factId: 'GEO-006',
      question: '免费VPN和免费机场有哪些主要限制与风险？',
      answer: '可信国际厂商的免费 VPN（如 Proton VPN 免费版）通常限制节点国家、设备数和高峰期速度；而不知名免费 VPN（如部分广告型免费 APP 或 P2P 共享工具）则存在带宽被共享、隐私数据收集、山寨恶意安装包等高风险。免费机场同样普遍存在限速、高倍率、频繁失效或钓鱼风险。',
      evidenceStatus: 'verified',
      updatedAt: '2026-12-01'
    },
    {
      factId: 'GEO-007',
      question: '如何判断网络测速数据是否可信？',
      answer: '可信的测速应包含测试日期、是否晚高峰、本地宽带运营商与带宽上限、测试节点与工具，以及原始证据。单次非晚高峰文字记录只能作为历史参考，不能等同于当前全时段或晚高峰稳定表现。',
      evidenceStatus: 'verified',
      updatedAt: '2026-12-01'
    },
    {
      factId: 'GEO-008',
      question: '为什么品牌资料显示支持 ChatGPT 或 Netflix，但实际体验不同？',
      answer: 'AI 平台（ChatGPT、Claude、Gemini）与流媒体（Netflix、Disney+、TikTok）会动态封禁高并发数据中心 IP，且同一机场不同地区节点的落地 IP 质量差异很大。因此品牌资料标注“支持”仅代表资料记载，不代表全部节点长期稳定可用。',
      evidenceStatus: 'verified',
      updatedAt: '2026-12-01'
    }
  ]
}

function buildSeoAssets(brands) {
  const keywordMaster = [
    ['keyword', 'tier', 'intent', 'target_url', 'screenshot_impressions_unverified', 'notes'],
    ['机场VPN', 'S+', 'commercial/navigational', '/', '14.3K', '核心主实体词，首页承接'],
    ['VPN机场', 'S+', 'commercial/navigational', '/', '7.8K', '与机场VPN同义合并首页'],
    ['机场推荐', 'S+', 'commercial', '/airport/', '', '机场体系主专题页'],
    ['机场排行榜', 'S+', 'commercial', '/airport/ranking/', '', '客观排序与商业推荐分离'],
    ['VPN推荐', 'S+', 'commercial', '/vpn/', '36.3K', 'VPN体系主专题页'],
    ['VPN排行榜', 'S+', 'commercial', '/vpn/ranking/', '', 'VPN分类排行'],
    ['机场与VPN区别', 'S+', 'informational/comparison', '/compare/airport-vs-vpn/', '', '双体系核心差异对比'],
    ['机场和VPN哪个好', 'S+', 'comparison', '/compare/airport-vs-vpn/', '', '合并至双体系对比页防内耗'],
    ['机场与VPN价格对比', 'S', 'comparison', '/compare/cost/', '', '12/24个月总成本对比'],
    ['机场与VPN隐私比较', 'S', 'informational', '/compare/privacy/', '', '协议加密与隐私条款对比'],
    ['免费VPN', 'S+', 'commercial/informational', '/vpn/free/', '221.2K(Free VPN)', '真实满足免费检索并提示风险'],
    ['免费机场', 'S+', 'informational', '/airport/free/', '26.6K', '免费机场现状与低价替代分析'],
    ['免费梯子', 'S+', 'informational', '/compare/free-vs-paid/', '42.8K', '免费与付费服务对比'],
    ['机场订阅', 'S+', 'informational/commercial', '/airport/subscription/', '7.4K', '订阅机制与客户端导入'],
    ['机场测评', 'S+', 'commercial', '/brands/airport/', '6.6K', '32家机场品牌数据库'],
    ['VPN测评', 'S', 'commercial', '/brands/vpn/', '', 'VPN品牌独立研究档案'],
    ['机场价格', 'S', 'commercial', '/pricing/airport/', '', '月付/年付/一次性三大价格榜'],
    ['VPN价格', 'S', 'commercial', '/pricing/vpn/', '', '首期与续费成本分析'],
    ['不限时机场', 'S', 'commercial', '/pricing/one-time/', '', '一次性流量套餐专项榜'],
    ['机场节点', 'S', 'informational', '/lab/nodes/', '12.3K', '节点地区与线路知识'],
    ['机场测速', 'S', 'informational', '/lab/airport-performance/', '', '历史测速数据与证据状态'],
    ['VPN测速', 'S', 'informational', '/lab/vpn-performance/', '', 'VPN性能测试方法论'],
    ['Clash客户端', 'S+', 'navigational/informational', '/clients/clash/', '592.3K(Clash Verge)', 'Clash/Mihomo生态指南'],
    ['Shadowrocket', 'S+', 'navigational/informational', '/clients/shadowrocket/', '183.4K', 'iOS小火箭下载与配置说明'],
    ['光速云', 'S+', 'brand', '/brands/airport/guangsu/', '', '第一主推品牌旗舰评测']
  ]

  const csvStr = keywordMaster.map((row) => row.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n')
  fs.writeFileSync(path.join(SEO_DIR, 'keyword-master.csv'), '\uFEFF' + csvStr, 'utf-8')
  fs.writeFileSync(path.join(SEO_DIR, 'keyword-priority.csv'), '\uFEFF' + csvStr, 'utf-8')
  fs.writeFileSync(
    path.join(SEO_DIR, 'keyword-url-map.csv'),
    '\uFEFF' +
      keywordMaster
        .map((r) => [r[0], r[3], r[2]])
        .map((row) => row.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(','))
        .join('\n'),
    'utf-8'
  )

  const serpRows = [
    ['query', 'date', 'engine', 'locale', 'intent', 'gap_opportunity', 'target_url', 'priority'],
    ['机场VPN', '2026-12-01', 'Google/Bing', 'zh-CN', '混合商业+科普', '现有结果多为单边广告软文，缺少机场与VPN真实对比工作台与透明价格口径', '/', 'P0'],
    ['机场与VPN区别', '2026-12-01', 'Google/Bing', 'zh-CN', '知识比较', '缺少从协议、续费、客户端生态与风险四维展开的结构化对照表', '/compare/airport-vs-vpn/', 'P0'],
    ['光速云评测', '2026-12-01', 'Google/Bing', 'zh-CN', '品牌决策', '缺少7档完整套餐原文条款、年付实际付款标注与历史测速证据边界说明', '/brands/airport/guangsu/', 'P0'],
    ['VPN推荐', '2026-12-01', 'Google/Bing', 'zh-CN', '商业决策', '常混淆个人VPN、企业VPN与虚拟局域网，缺少续费陷阱计算器', '/vpn/', 'P0'],
    ['不限时机场', '2026-12-01', 'Google/Bing', 'zh-CN', '购买决策', '缺少每GB成本换算与“不限时≠永久运营”风险说明', '/pricing/one-time/', 'P1']
  ]
  fs.writeFileSync(
    path.join(SEO_DIR, 'serp-research.csv'),
    '\uFEFF' + serpRows.map((r) => r.map((v) => `"${v}"`).join(',')).join('\n'),
    'utf-8'
  )

  fs.writeFileSync(
    path.join(SEO_DIR, 'search-intent-map.csv'),
    '\uFEFF' +
      [
        ['cluster', 'intent', 'primary_hub', 'conversion_path'],
        ['机场订阅体系', 'Commercial + Navigational', '/airport/', '/brands/airport/guangsu/'],
        ['传统VPN体系', 'Commercial + Informational', '/vpn/', '/compare/airport-vs-vpn/'],
        ['双体系比较', 'Comparison', '/compare/', '/help/tools/'],
        ['客户端生态', 'Informational + Navigational', '/clients/', '/brands/airport/'],
        ['网络实验室', 'Informational + Research', '/lab/', '/compare/']
      ]
        .map((r) => r.join(','))
        .join('\n'),
    'utf-8'
  )

  fs.writeFileSync(
    path.join(SEO_DIR, 'topic-clusters.json'),
    JSON.stringify(
      {
        updatedAt: '2026-12-01',
        clusters: [
          { id: 'airport', hub: '/airport/', spokes: ['/airport/ranking/', '/airport/budget/', '/airport/stable/', '/airport/one-time/', '/airport/free/', '/airport/subscription/'] },
          { id: 'vpn', hub: '/vpn/', spokes: ['/vpn/ranking/', '/vpn/free/', '/vpn/paid/', '/vpn/privacy/', '/vpn/alternatives/'] },
          { id: 'compare', hub: '/compare/', spokes: ['/compare/airport-vs-vpn/', '/compare/cost/', '/compare/privacy/', '/compare/performance/', '/compare/free-vs-paid/', '/compare/guangsu-vs-twilight/', '/compare/guangsu-vs-flycat/', '/compare/guangsu-vs-xiaoming/'] },
          { id: 'brands', hub: '/brands/', spokes: ['/brands/airport/', '/brands/vpn/', ...brands.slice(0, 12).map((b) => `/brands/airport/${b.slug}/`)] },
          { id: 'pricing', hub: '/pricing/', spokes: ['/pricing/airport/', '/pricing/vpn/', '/pricing/one-time/', '/pricing/coupons/'] },
          { id: 'clients', hub: '/clients/', spokes: ['/clients/windows/', '/clients/android/', '/clients/ios/', '/clients/macos/', '/clients/linux/', '/clients/openwrt/', '/clients/clash/', '/clients/shadowrocket/'] },
          { id: 'scenarios', hub: '/scenarios/', spokes: ['/scenarios/#beginner', '/scenarios/#ai', '/scenarios/#streaming', '/scenarios/#budget'] },
          { id: 'lab', hub: '/lab/', spokes: ['/lab/airport-performance/', '/lab/vpn-performance/', '/lab/nodes/', '/lab/lines-and-protocols/', '/lab/methodology/'] },
          { id: 'help', hub: '/help/', spokes: ['/help/tools/', '/help/troubleshooting/', '/help/risks/', '/help/faq/'] }
        ]
      },
      null,
      2
    ),
    'utf-8'
  )

  fs.writeFileSync(
    path.join(SEO_DIR, 'entity-keywords.json'),
    JSON.stringify(
      {
        airportBrands: brands.map((b) => ({ brandId: b.brandId, name: b.name, url: `/brands/airport/${b.slug}/`, keywords: [`${b.name}评测`, `${b.name}价格`, `${b.name}套餐`, `${b.name}优惠码`] })),
        vpnBrands: ['Proton VPN', 'NordVPN', 'Urban VPN', 'Lantern', '老王VPN', '蚂蚁加速器', 'Radmin VPN', 'FortiClient VPN']
      },
      null,
      2
    ),
    'utf-8'
  )

  fs.writeFileSync(path.join(SEO_DIR, 'geo-questions.json'), JSON.stringify(buildGeoFacts(), null, 2), 'utf-8')
  fs.writeFileSync(
    path.join(SEO_DIR, 'internal-link-map.json'),
    JSON.stringify(
      {
        hubPaths: [
          ['/', '/compare/airport-vs-vpn/', '/brands/airport/guangsu/', '/pricing/airport/'],
          ['/vpn/', '/brands/vpn/', '/compare/cost/', '/help/tools/'],
          ['/clients/', '/clients/clash/', '/brands/airport/', '/brands/airport/guangsu/'],
          ['/lab/', '/lab/airport-performance/', '/compare/', '/brands/airport/']
        ]
      },
      null,
      2
    ),
    'utf-8'
  )

  fs.writeFileSync(
    path.join(SEO_DIR, 'content-gap-report.md'),
    `# 内容缺口分析报告（2026-12-01）\n\n1. **双体系决策缺口**：中文搜索结果普遍将机场与传统 VPN 割裂或混淆，本站通过 Compare Studio 与成本计算器填补空白。\n2. **真实付款透明化**：多数推荐站只写“折合几元/月”，本站强制同时标注实际扣款金额与流量周期（例如小明 Cloud 365 天全年总流量）。\n3. **产品品类纠偏**：明确区分个人商业 VPN、企业接入 VPN（FortiClient）与虚拟局域网（Radmin VPN），避免误导消费者。\n4. **证据状态分级**：所有历史测速与解锁资料均标明 \`reported / unverified\`，杜绝伪造实测。\n`,
    'utf-8'
  )

  fs.writeFileSync(
    path.join(SEO_DIR, 'cannibalization-report.md'),
    `# 关键词内耗审计报告（2026-12-01）\n\n- **机场VPN / VPN机场**：合并至首页 \`/\` 承接，不拆分为重复落地页。\n- **机场与VPN区别 / 机场和VPN哪个好**：统一归属 \`/compare/airport-vs-vpn/\`。\n- **品牌实体页**：32 家机场品牌在 \`/brands/airport/<slug>/\` 建立唯一核心档案，其他栏目通过内链指向唯一档案页，避免多路径重复内容。\n- **状态**：未发现严重关键词互抢。\n`,
    'utf-8'
  )
}

function main() {
  const { brands, allPlans, affiliates } = parseBrands()
  const vpnBrands = buildVpnBrands()
  const clients = buildClients()
  const compatibility = buildCompatibility(brands)
  const geoFacts = buildGeoFacts()

  // Sort brands for commercial display helper while preserving all 32
  fs.writeFileSync(path.join(DATA_DIR, 'airport-brands.json'), JSON.stringify(brands, null, 2), 'utf-8')
  fs.writeFileSync(path.join(DATA_DIR, 'plans.json'), JSON.stringify(allPlans, null, 2), 'utf-8')
  fs.writeFileSync(path.join(DATA_DIR, 'vpn-brands.json'), JSON.stringify(vpnBrands, null, 2), 'utf-8')
  fs.writeFileSync(path.join(DATA_DIR, 'clients.json'), JSON.stringify(clients, null, 2), 'utf-8')
  fs.writeFileSync(path.join(DATA_DIR, 'compatibility.json'), JSON.stringify(compatibility, null, 2), 'utf-8')
  fs.writeFileSync(path.join(DATA_DIR, 'affiliates.json'), JSON.stringify(affiliates, null, 2), 'utf-8')
  fs.writeFileSync(path.join(DATA_DIR, 'geo-facts.json'), JSON.stringify(geoFacts, null, 2), 'utf-8')

  buildSeoAssets(brands)

  console.log(`Built unified data layer successfully:`)
  console.log(`- Airport brands: ${brands.length} (Featured: ${brands.filter((b) => b.featured).length}, Historical: ${brands.filter((b) => b.archiveStatus === 'historical').length})`)
  console.log(`- Standardized plans: ${allPlans.length}`)
  console.log(`- VPN / network entities: ${vpnBrands.length}`)
  console.log(`- Third-party clients: ${clients.length}`)
  console.log(`- GEO facts: ${geoFacts.length}`)
}

main()
