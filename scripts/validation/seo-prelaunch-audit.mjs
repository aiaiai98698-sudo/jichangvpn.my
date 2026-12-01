import fs from 'node:fs'
import path from 'node:path'

const DIST = path.join(process.cwd(), '.vitepress', 'dist')
const SITE = 'https://jichangvpn.my'

const sitemap = fs.readFileSync(path.join(DIST, 'sitemap.xml'), 'utf-8')
const sitemapLocs = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1])
const sitemapSet = new Set(sitemapLocs)

function walkHtml(dir, acc = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name)
    if (e.isDirectory()) {
      if (e.name === 'assets' || e.name === 'pagefind') continue
      walkHtml(full, acc)
    } else if (e.name.endsWith('.html')) {
      acc.push(full)
    }
  }
  return acc
}

const files = walkHtml(DIST)
const titles = new Map()
const descs = new Map()
const issues = []

for (const f of files) {
  const rel = path.relative(DIST, f).replace(/\\/g, '/')
  if (rel === '404.html') continue
  const html = fs.readFileSync(f, 'utf-8')

  const title = (html.match(/<title>(.*?)<\/title>/) || ['', ''])[1]
  const desc = (html.match(/<meta name="description" content="([^"]*)"/) || ['', ''])[1]
  const canonicals = [...html.matchAll(/<link rel="canonical" href="([^"]+)"/g)].map((m) => m[1])
  const robots = (html.match(/<meta name="robots" content="([^"]*)"/) || ['', ''])[1]
  const h1Count = (html.match(/<h1[\s>]/g) || []).length
  const hasSchema = html.includes('application/ld+json')
  const hasOg = html.includes('property="og:url"')

  if (!title) issues.push(`[missing title] ${rel}`)
  else if (titles.has(title)) issues.push(`[dup title] ${rel} == ${titles.get(title)}`)
  else titles.set(title, rel)

  if (!desc) issues.push(`[missing desc] ${rel}`)
  else if (descs.has(desc)) issues.push(`[dup desc] ${rel} == ${descs.get(desc)}`)
  else descs.set(desc, rel)

  if (canonicals.length !== 1) issues.push(`[canonical count=${canonicals.length}] ${rel}`)
  else {
    const c = canonicals[0]
    if (!c.startsWith(SITE)) issues.push(`[bad canonical domain] ${rel}: ${c}`)
    if (!sitemapSet.has(c)) issues.push(`[canonical not in sitemap] ${rel}: canonical=${c}`)
  }

  if (!robots) issues.push(`[missing robots meta] ${rel}`)
  if (robots.includes('noindex')) issues.push(`[unexpected noindex] ${rel}`)
  if (h1Count !== 1) issues.push(`[h1 count=${h1Count}] ${rel}`)
  if (!hasSchema) issues.push(`[missing schema] ${rel}`)
  if (!hasOg) issues.push(`[missing og:url] ${rel}`)
}

const badSitemap = sitemapLocs.filter((u) => !u.startsWith(SITE) || u.includes('localhost') || u.includes('www.') || u.includes('404'))
if (badSitemap.length) issues.push(`[bad sitemap urls] ${badSitemap.join(', ')}`)

const robotsTxt = fs.readFileSync(path.join(DIST, 'robots.txt'), 'utf-8')
if (robotsTxt.includes('Disallow: /')) issues.push('[robots.txt has Disallow: /]')

console.log(`Checked ${files.length - 1} indexable HTML pages + ${sitemapLocs.length} sitemap URLs.`)
console.log(`Sample sitemap URLs: ${sitemapLocs.slice(0, 4).join(' | ')}`)
if (issues.length) {
  console.log(`Found ${issues.length} SEO issues (showing first 12):`)
  issues.slice(0, 12).forEach((i) => console.log(' - ' + i))
} else {
  console.log('ALL PRE-LAUNCH SEO CHECKS PASSED WITH 0 ISSUES!')
}
