import fs from 'node:fs'
import path from 'node:path'

const DIST = path.join(process.cwd(), '.vitepress', 'dist')
const brands = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'data', 'airport-brands.json'), 'utf-8'))
const errors = []

// 1. Essential static deployment & SEO files
for (const rel of [
  'index.html',
  '404.html',
  'robots.txt',
  'sitemap.xml',
  '.htaccess',
  'favicon.svg',
  'pagefind/pagefind.js',
  'sitemap/index.html'
]) {
  if (!fs.existsSync(path.join(DIST, rel))) {
    errors.push(`Missing required dist file: ${rel}`)
  }
}

// 2. Verify robots.txt references jichangvpn.my sitemap
const robots = fs.readFileSync(path.join(DIST, 'robots.txt'), 'utf-8')
if (!robots.includes('Sitemap: https://jichangvpn.my/sitemap.xml')) {
  errors.push('robots.txt missing https://jichangvpn.my/sitemap.xml')
}

// 3. Verify all 32 airport brand HTML pages exist
for (const b of brands) {
  const htmlPath = path.join(DIST, 'brands', 'airport', b.slug, 'index.html')
  if (!fs.existsSync(htmlPath)) {
    errors.push(`Missing brand HTML page: /brands/airport/${b.slug}/index.html`)
  }
}

// 4. Verify Guangsu flagship HTML contains exact affiliate URL and rel="nofollow sponsored noopener"
const gsHtml = fs.readFileSync(path.join(DIST, 'brands', 'airport', 'guangsu', 'index.html'), 'utf-8')
if (!gsHtml.includes('https://sahude.gsyvipaff.com/#/?code=keqgvT5Y')) {
  errors.push('Guangsu HTML missing exact affiliate URL')
}
if (!gsHtml.includes('nofollow sponsored noopener')) {
  errors.push('Guangsu HTML missing rel="nofollow sponsored noopener"')
}

// 5. Walk all HTML files and verify internal links resolve to real dist files
function collectHtml(dir, acc = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      if (entry.name === 'assets' || entry.name === 'pagefind') continue
      collectHtml(full, acc)
    } else if (entry.name.endsWith('.html')) {
      acc.push(full)
    }
  }
  return acc
}

const htmlFiles = collectHtml(DIST)
const brokenLinks = []

for (const file of htmlFiles) {
  const content = fs.readFileSync(file, 'utf-8')
  const matches = [...content.matchAll(/href="(\/[^"#?]*)"/g)]
  for (const m of matches) {
    const href = m[1]
    if (href === '/' || href.startsWith('/assets/') || href.startsWith('/images/') || href.startsWith('/favicon')) continue
    const clean = href.replace(/^\/|\/$/g, '')
    const candidates = [
      path.join(DIST, clean),
      path.join(DIST, clean, 'index.html'),
      path.join(DIST, `${clean}.html`)
    ]
    if (!candidates.some((c) => fs.existsSync(c))) {
      brokenLinks.push(`${path.relative(DIST, file)} -> ${href}`)
    }
  }
}

if (brokenLinks.length > 0) {
  errors.push(`Broken internal links (${brokenLinks.length}):\n  ` + brokenLinks.slice(0, 15).join('\n  '))
}

// 6. Check sitemap.xml URL count
const sitemapXml = fs.readFileSync(path.join(DIST, 'sitemap.xml'), 'utf-8')
const urlCount = (sitemapXml.match(/<loc>/g) || []).length

if (errors.length > 0) {
  console.error('Dist validation FAILED:')
  errors.forEach((e) => console.error(' - ' + e))
  process.exit(1)
}

console.log(`Dist validation PASSED: ${htmlFiles.length} HTML pages, ${urlCount} sitemap URLs, 0 broken internal links, Pagefind & Apache config verified.`)
