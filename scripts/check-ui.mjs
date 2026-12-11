// Checks every screen for accessibility, overflow and console errors. Needs the app running: node scripts/check-ui.mjs [screenshot folder]
import { chromium } from '@playwright/test'
import { AxeBuilder } from '@axe-core/playwright'

const base = process.env.BASE_URL ?? 'http://localhost:3000'
const shots = process.argv[2]
const routes = ['/', '/library', '/patterns/compound-components', '/paths', '/challenges', '/mastery', '/settings', '/design-system', '/missing']
const problems = []
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH })

for (const theme of ['dark', 'light']) {
  const context = await browser.newContext()
  await context.addInitScript((t) => localStorage.setItem('pl-theme', t), theme)
  const page = await context.newPage()
  page.on('pageerror', (e) => problems.push(`${theme} ${page.url()} error: ${e.message}`))
  page.on('console', (m) => m.type() === 'error' && !m.text().includes('404') && problems.push(`${theme} ${page.url()} console: ${m.text()}`))
  for (const route of routes) {
    for (const width of [360, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 })
      await page.goto(base + route, { waitUntil: 'networkidle' })
      const over = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)
      if (over > 0) problems.push(`${theme} ${route} ${width}px: overflows by ${over}px`)
      if (width === 360 || width === 1440) {
        const { violations } = await new AxeBuilder({ page }).analyze()
        for (const v of violations) problems.push(`${theme} ${route} ${width}px: [${v.impact}] ${v.id} ${v.nodes[0].target} (${v.nodes.length}) ${v.nodes[0].any[0]?.message ?? ''}`)
        if (shots) await page.screenshot({ path: `${shots}/${theme}-${route.replaceAll('/', '_')}-${width}.png`, fullPage: true })
      }
    }
  }
  await context.close()
}

// Keyboard and behaviour
const page = await browser.newPage()
const expect = (name, ok) => { if (!ok) problems.push(`behaviour: ${name}`) }
await page.setViewportSize({ width: 360, height: 800 })
await page.goto(base, { waitUntil: 'networkidle' })
await page.keyboard.press('Tab')
expect('skip link is first', (await page.evaluate(() => document.activeElement.textContent)) === 'Skip to content')
await page.getByRole('button', { name: 'Open menu' }).focus()
await page.keyboard.press('Enter')
expect('menu opens', await page.getByRole('dialog').isVisible())
await page.keyboard.press('Escape')
expect('focus returns to menu button', await page.getByRole('button', { name: 'Open menu' }).evaluate((b) => b === document.activeElement))
await page.keyboard.press('Enter')
await page.getByRole('dialog').getByRole('link', { name: 'Pattern Library' }).click()
await page.waitForURL('**/library')
await page.getByRole('dialog').waitFor({ state: 'hidden' })
await page.getByLabel('Search patterns').fill('zzz')
expect('empty state', await page.getByText('No patterns match').isVisible())
await page.getByRole('button', { name: 'Clear search' }).click()
expect('cleared', await page.getByText('3 patterns').isVisible())
await page.getByRole('button', { name: 'Switch to light theme' }).click()
await page.reload({ waitUntil: 'networkidle' })
expect('theme survives reload', await page.evaluate(() => document.documentElement.dataset.theme === 'light'))

await browser.close()
console.log(problems.length ? problems.join('\n') : 'All checks passed')
process.exit(problems.length ? 1 : 0)
