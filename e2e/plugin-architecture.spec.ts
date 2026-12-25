import { expect, test, type Page } from '@playwright/test'
import { openPlayground, output, preview, replaceCode } from './playground-helpers'
import { checks, lessons, openChallenge, sample, tryCode } from './prove-helpers'
import { samplePage } from './sample-helpers'

// What the reader is told to try, in the real sandbox, and what a frame keeps out.

const lesson = lessons.find((l) => l.id === 'plugin-architecture')!
const press = (page: Page, name: string) => preview(page).getByRole('button', { name, exact: true }).click()

async function change(page: Page, file: string, from: string, to: string) {
  const code = sample(lesson, file)
  expect(code).toContain(from)
  await page.getByRole('tab', { name: file }).click()
  await replaceCode(page, code.replace(from, to))
}

test('the roof opens beside a broken tile, and the tile is back after Try again', async ({ page }) => {
  await openPlayground(page, 'plugin-architecture')
  await press(page, 'Unplug the soil sensor')
  await expect(preview(page).getByText('Soil does not work.')).toBeVisible()
  await expect(output(page)).toContainText('Plugin “Soil”')
  await press(page, 'Open the roof')
  await expect(preview(page).getByRole('button', { name: 'Close the roof' })).toBeVisible()
  await press(page, 'Plug it in')
  await expect(preview(page).getByText('Soil does not work.')).toBeVisible()
  await press(page, 'Try again')
  await expect(preview(page).getByText('Soil: 31.0 %')).toBeVisible()
})

test('a second part of a plugin appears in the place for alarms, and opens the roof', async ({ page }) => {
  await openPlayground(page, 'plugin-architecture')
  await change(page, 'makers.tsx', 'parts: { tile: AirTile },', 'parts: { tile: AirTile, alarm: ({ openRoof }) => <button onClick={openRoof}>Let air in</button> },')
  await press(page, 'Let air in')
  await expect(preview(page).getByRole('button', { name: 'Close the roof' })).toBeVisible()
})

test('a list that is only changed does not let the soil plugin go', async ({ page }) => {
  await openPlayground(page, 'plugin-architecture')
  await change(page, 'registry.ts', '  plugins = next.sort((a, b) => a.name.localeCompare(b.name))', "  ;(plugins as Plugin[]).splice(0, 9, ...next)\n  console.log('changed to', next.length)")
  await expect(preview(page).getByText('Soil: 31.0 %')).toBeVisible()
  await expect(output(page)).toContainText('changed to 2')
  await press(page, 'Remove the soil plugin')
  await expect(output(page)).toContainText('changed to 1')
  await expect(preview(page).getByText('Soil: 31.0 %')).toBeVisible()
})

test('a tile in a sandboxed frame runs, and reaches neither the storage nor the page', async ({ page }) => {
  const tile = `<p id="out"></p><script>
    const attempt = (what) => { try { return String(what()) } catch (error) { return error.name } }
    document.getElementById('out').textContent = [attempt(() => localStorage.getItem('session')), attempt(() => parent.document.title)].join(', ')
  </script>`
  const body = await samplePage('src/content/lessons/plugin-architecture/samples', `
    import { createRoot } from 'react-dom/client'
    import { UnknownTile } from './mistake-trust-right'
    localStorage.setItem('session', 'secret')
    createRoot(document.getElementById('root')!).render(<><UnknownTile name="Free" address="/tile" /><iframe title="Open" src="/tile" /></>)`)
  await page.route('http://panel.test/**', (route) => route.fulfill({ contentType: 'text/html', body: route.request().url().endsWith('/tile') ? tile : body }))
  await page.goto('http://panel.test/')
  await expect(page.frameLocator('iframe[title="Open"]').locator('#out')).toHaveText('secret, Sample')
  await expect(page.frameLocator('iframe[title="Tile of Free"]').locator('#out')).toHaveText('SecurityError, SecurityError')
})

test('in the real sandbox, each wrong registry fails its own check, and the solution passes', async ({ page }) => {
  test.setTimeout(150_000)
  await openChallenge(page, lesson)
  const failing = {
    'one-boundary': 'A tile that fails harms nobody else, and the panel says which it is',
    'position-as-key': 'A plugin that leaves is gone, and the others keep their state',
    'order-of-arrival': 'The tiles stand in the order of their names',
    'takes-the-newer-one': 'A second plugin with the same id is refused',
  }
  for (const [file, name] of Object.entries(failing)) {
    await tryCode(page, sample(lesson, `challenge/wrong/${file}.tsx`), '6 of 7 checks pass')
    await expect(checks(page).getByRole('list', { name: 'Results of each check' }).getByRole('listitem').first()).toContainText(name)
  }
  await tryCode(page, sample(lesson, 'challenge/solution/plugins.tsx'), 'All 7 checks pass')
})
