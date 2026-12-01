/**
 * Optional IndexNow submission helper for https://jichangvpn.my
 * Usage: INDEXNOW_KEY=<your-public-key> node scripts/indexnow/submit-indexnow.mjs
 * Note: Ensure https://jichangvpn.my/<INDEXNOW_KEY>.txt is deployed in public/ before submitting.
 */
import fs from 'node:fs'
import path from 'node:path'

const HOST = 'jichangvpn.my'
const KEY = process.env.INDEXNOW_KEY

if (!KEY) {
  console.log('INDEXNOW_KEY not set. Set INDEXNOW_KEY and place <key>.txt in public/ before running.')
  process.exit(0)
}

const sitemapPath = path.join(process.cwd(), '.vitepress', 'dist', 'sitemap.xml')
if (!fs.existsSync(sitemapPath)) {
  console.error('sitemap.xml not found. Run `npm run build` first.')
  process.exit(1)
}

const xml = fs.readFileSync(sitemapPath, 'utf-8')
const urlList = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1])

const payload = {
  host: HOST,
  key: KEY,
  keyLocation: `https://${HOST}/${KEY}.txt`,
  urlList
}

const res = await fetch('https://api.indexnow.org/IndexNow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload)
})

console.log(`IndexNow API response: HTTP ${res.status} (${urlList.length} URLs submitted).`)
console.log('Note: HTTP 200/202 indicates API acceptance only, not guaranteed indexing or ranking.')
