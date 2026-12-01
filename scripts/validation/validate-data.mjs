import fs from 'node:fs'
import path from 'node:path'

const DATA_DIR = path.join(process.cwd(), 'data')
const errors = []

function readJson(file) {
  return JSON.parse(fs.readFileSync(path.join(DATA_DIR, file), 'utf-8'))
}

const brands = readJson('airport-brands.json')
const plans = readJson('plans.json')
const vpnBrands = readJson('vpn-brands.json')
const clients = readJson('clients.json')
const affiliates = readJson('affiliates.json')

// 1. Check 32 airport brands
if (brands.length !== 32) {
  errors.push(`Expected 32 airport brands, found ${brands.length}`)
}

// 2. Check unique brandIds and slugs
const brandIds = new Set()
const slugs = new Set()
for (const b of brands) {
  if (brandIds.has(b.brandId)) errors.push(`Duplicate brandId: ${b.brandId}`)
  if (slugs.has(b.slug)) errors.push(`Duplicate slug: ${b.slug}`)
  brandIds.add(b.brandId)
  slugs.add(b.slug)
}

// 3. Check exact 12 featured commercial order
const expectedOrder = [
  '光速云', '暮光加速', '飞猫云', '微风网络', '大佬云', '星岛梦',
  '速界', '隐形人', 'U1S1', '唯兔云', '小明 Cloud', '二猫云'
]
const featured = brands.filter((b) => b.featured).sort((a, b) => a.commercialRank - b.commercialRank)
if (featured.length !== 12) {
  errors.push(`Expected 12 featured brands, found ${featured.length}`)
} else {
  featured.forEach((b, i) => {
    if (b.name !== expectedOrder[i]) {
      errors.push(`Commercial rank #${i + 1} expected ${expectedOrder[i]}, got ${b.name}`)
    }
  })
}

// 4. Check Guangsu affiliate link & 7 plans
const guangsu = brands.find((b) => b.slug === 'guangsu')
const expectedGsUrl = 'https://sahude.gsyvipaff.com/#/?code=keqgvT5Y'
if (!guangsu || guangsu.affiliate.url !== expectedGsUrl) {
  errors.push(`Guangsu affiliate URL mismatch: ${guangsu?.affiliate?.url}`)
}
const gsPlans = plans.filter((p) => p.brandId === 'guangsu')
if (gsPlans.length !== 7) {
  errors.push(`Expected 7 Guangsu plans, found ${gsPlans.length}`)
}

// 5. Check unique planIds
const planIds = new Set()
for (const p of plans) {
  if (planIds.has(p.planId)) errors.push(`Duplicate planId: ${p.planId}`)
  planIds.add(p.planId)
}

// 6. Check Firefly & 云界线 candidate links not auto-enabled
for (const s of ['firefly', 'yunjiexian']) {
  const b = brands.find((x) => x.slug === s)
  if (!b || b.affiliate.canPromote !== false) {
    errors.push(`Brand ${s} has candidate affiliate links and must not have canPromote=true`)
  }
}

// 7. Check Xiaoming 365-day plans are yearly-total
const xm365 = plans.filter((p) => p.brandId === 'xiaoming-cloud' && p.billingCycle === '365-days')
if (xm365.length !== 2 || xm365.some((p) => p.trafficCycle !== 'yearly-total')) {
  errors.push(`Xiaoming Cloud 365-day plans must have trafficCycle='yearly-total'`)
}

// 8. Check historical brands excluded from current candidates
for (const s of ['yuzhouyun', 'lingdongyun', 'langwang', 'edgenova']) {
  const b = brands.find((x) => x.slug === s)
  if (!b || b.archiveStatus !== 'historical') {
    errors.push(`Brand ${s} must be marked archiveStatus='historical'`)
  }
  const currentPlans = plans.filter((p) => p.brandId === s && p.isCurrentCandidate)
  if (currentPlans.length > 0) {
    errors.push(`Historical brand ${s} has plans marked isCurrentCandidate=true`)
  }
}

// 9. Check unique clientIds & VPN brandIds
const clientIds = new Set()
for (const c of clients) {
  if (clientIds.has(c.clientId)) errors.push(`Duplicate clientId: ${c.clientId}`)
  clientIds.add(c.clientId)
}
const vpnIds = new Set()
for (const v of vpnBrands) {
  if (vpnIds.has(v.brandId)) errors.push(`Duplicate vpn brandId: ${v.brandId}`)
  vpnIds.add(v.brandId)
}

if (errors.length > 0) {
  console.error('Data validation FAILED:')
  errors.forEach((e) => console.error(' - ' + e))
  process.exit(1)
}

console.log(`Data validation PASSED: ${brands.length} airport brands, ${plans.length} plans, ${vpnBrands.length} VPN entities, ${clients.length} clients, ${affiliates.length} affiliate entries.`)
