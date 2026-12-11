// Fails when a page loads more JavaScript than its budget. Run after `npm run build`.
import { globSync, readFileSync } from 'node:fs'
import { gzipSync } from 'node:zlib'

const budget = 200 // KB, gzipped; see docs/ARCHITECTURE.md section 9
const pages = globSync('.next/server/app/**/*.html').sort()
if (pages.length === 0) throw new Error('No built pages found. Run npm run build first.')

const sizes = new Map()
const gzipped = (url) => {
  if (!sizes.has(url)) sizes.set(url, gzipSync(readFileSync(decodeURIComponent(url.replace('/_next/', '.next/')))).length)
  return sizes.get(url)
}
let over = 0
for (const page of pages) {
  const tags = readFileSync(page, 'utf8').match(/<script\b[^>]*>/g) ?? []
  // Modern browsers skip nomodule scripts.
  const urls = new Set(tags.filter((t) => !/nomodule/i.test(t)).map((t) => t.match(/src="([^"?]+\.js)/)?.[1]).filter(Boolean))
  if (urls.size === 0) throw new Error(`${page} lists no scripts; this check needs updating.`)
  const kb = [...urls].reduce((sum, url) => sum + gzipped(url), 0) / 1024
  if (kb > budget) over++
  console.log(`${kb > budget ? 'OVER' : 'ok  '} ${kb.toFixed(0).padStart(4)} KB  ${page.replaceAll('\\', '/').replace('.next/server/app', '')}`)
}
if (over > 0) { console.error(`${over} page(s) over the ${budget} KB budget`); process.exit(1) }
