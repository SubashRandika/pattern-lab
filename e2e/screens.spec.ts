import { AxeBuilder } from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

const routes = ['/', '/library', '/library?view=list', '/library?q=zzz', '/patterns/compound-components', '/patterns/compound-components/discover', '/patterns/compound-components/concept', '/patterns/compound-components/visualize', '/patterns/compound-components/implementation', '/patterns/compound-components/applications', '/patterns/compound-components/mistakes', '/patterns/render-props/visualize', '/patterns/render-props/discover', '/patterns/render-props/implementation', '/patterns/render-props/mistakes', '/patterns/state-reducer/visualize', '/patterns/state-reducer/concept', '/patterns/state-reducer/applications', '/patterns/state-reducer/mistakes', '/patterns/state-reducer/playground', '/patterns/state-reducer/assessment', '/patterns/state-reducer/challenge', '/patterns/compound-components/challenge', '/paths', '/paths/advanced-react-patterns', '/challenges', '/mastery', '/settings', '/design-system', '/missing']

for (const theme of ['dark', 'light']) {
  for (const route of routes) {
    test(`${route} in ${theme}: accessible, fits every width, no errors`, async ({ page }) => {
      test.slow()
      const errors: string[] = []
      page.on('pageerror', (e) => errors.push(e.message))
      page.on('console', (m) => { if (m.type() === 'error' && !(route === '/missing' && m.text().includes('404'))) errors.push(m.text()) })
      // Runs in every frame, including the sandbox, where storage is blocked on purpose.
      await page.addInitScript((t) => { try { localStorage.setItem('pl-theme', t) } catch { /* the sandbox */ } }, theme)
      await page.goto(route)
      await expect(page.getByRole('heading', { level: 1 })).toBeAttached()
      if (route.endsWith('/visualize')) await expect(page.getByRole('button', { name: 'Play', exact: true })).toBeVisible()
      for (const width of [360, 768, 1024, 1440]) {
        await page.setViewportSize({ width, height: 900 })
        expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), `sideways scroll at ${width}px`).toBeLessThanOrEqual(0)
        // CodeMirror's scroll area holds a focusable text area, which axe does not notice.
        const { violations } = await new AxeBuilder({ page }).exclude('.cm-scroller').analyze()
        expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(' ')}`), `accessibility at ${width}px`).toEqual([])
      }
      expect(errors).toEqual([])
    })
  }
}

test('the phone menu works by keyboard', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 })
  await page.goto('/')
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused()
  const menu = page.getByRole('button', { name: 'Open menu' })
  await menu.focus()
  await page.keyboard.press('Enter')
  await page.keyboard.press('Escape')
  await expect(menu).toBeFocused()
  await page.keyboard.press('Enter')
  await page.getByRole('dialog').getByRole('link', { name: 'Pattern Library' }).press('Enter')
  await expect(page).toHaveURL('/library')
  await expect(page.getByRole('dialog')).toBeHidden()
})

test('the library can be searched, including by other names', async ({ page }) => {
  await page.goto('/library')
  await page.getByLabel('Search patterns').fill('function as children')
  await expect(page.getByText('1 pattern', { exact: true })).toBeVisible()
  await expect(page.getByRole('link', { name: /Render Props/ })).toBeVisible()
  await page.getByLabel('Search patterns').fill('zzz')
  await page.getByRole('button', { name: 'Clear filters' }).click()
  await expect(page.getByText('3 patterns')).toBeVisible()
})
