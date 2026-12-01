import fs from 'node:fs'
import path from 'node:path'

const avatarPath = path.join(process.cwd(), 'public', 'images', 'avatar.webp')
const outPath = path.join(process.cwd(), 'public', 'favicon.svg')

const b64 = fs.readFileSync(avatarPath).toString('base64')
const svg = [
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">',
  '  <defs><clipPath id="c"><circle cx="32" cy="32" r="32"/></clipPath></defs>',
  `  <image href="data:image/webp;base64,${b64}" width="64" height="64" preserveAspectRatio="xMidYMid slice" clip-path="url(#c)"/>`,
  '</svg>'
].join('\n')

fs.writeFileSync(outPath, svg, 'utf-8')
console.log(`Wrote valid favicon.svg (${svg.length} bytes, base64 length ${b64.length})`)
