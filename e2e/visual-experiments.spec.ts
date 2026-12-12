import { expect, test, type Page } from '@playwright/test'
import { closeSections, openSections } from './lesson-helpers'
import { lessons } from './prove-helpers'

const status = (page: Page) => page.getByRole('main').getByRole('status')
const open = async (page: Page, lesson: string) => {
  await page.goto(`/patterns/${lesson}/visualize`)
  await expect(page.getByRole('button', { name: 'Play', exact: true })).toBeVisible()
}

for (const lesson of lessons.filter((l) => l.scene).map((l) => l.id)) {
  test(`${lesson}: every step can be reached by keyboard, and seeing them all completes the section`, async ({ page }) => {
    await open(page, lesson)
    const nav = await openSections(page)
    await expect(nav.getByRole('link', { name: /pattern ?, not completed/ })).toBeVisible()
    await closeSections(page)
    const steps = await page.getByRole('list', { name: 'Steps', exact: true }).getByRole('button').count()
    await page.getByRole('button', { name: 'Next step' }).focus()
    for (let i = 2; i <= steps; i++) {
      await page.keyboard.press('Enter')
      await expect(status(page)).toContainText(`Step ${i} of ${steps}`)
    }
    await expect(page.getByRole('button', { name: 'Next step' })).toBeFocused()
    await openSections(page)
    await expect(nav.getByRole('link', { name: /Visualize the pattern ?, completed/ })).toBeVisible()
    await page.reload()
    await openSections(page)
    await expect(nav.getByRole('link', { name: /Visualize the pattern ?, completed/ })).toBeVisible()
  })
}

test('plays by itself, faster at double speed, and stops when paused', async ({ page }) => {
  await open(page, 'render-props')
  await page.getByRole('button', { name: '2×' }).click()
  await page.getByRole('button', { name: 'Play', exact: true }).click()
  await expect(status(page)).toContainText('Step 2', { timeout: 8000 })
  await page.getByRole('button', { name: 'Pause' }).click()
  await page.waitForTimeout(5000)
  await expect(status(page)).toContainText('Step 2')
})

test('diagram parts explain themselves by keyboard and mouse', async ({ page }) => {
  await open(page, 'compound-components')
  await page.getByRole('button', { name: /^TabList/ }).focus()
  await page.keyboard.press('Enter')
  await expect(page.getByText('Layout only.')).toBeVisible()
  await page.getByRole('button', { name: /^TabsContext/ }).click()
  await expect(page.getByText('Carries the selected tab')).toBeVisible()
})

test('the code follows the step and scrolls to the marked lines', async ({ page }) => {
  await open(page, 'compound-components')
  const code = page.getByRole('region', { name: 'Code: tabs.tsx' })
  await page.getByRole('button', { name: 'Step 5: Only the readers render' }).click()
  await expect(code.locator('mark').first()).toHaveText('function useTabs() {')
  const inside = await code.evaluate((pre) => { const m = pre.querySelector('mark')!.getBoundingClientRect(); const p = pre.getBoundingClientRect(); return m.top >= p.top && m.bottom <= p.bottom })
  expect(inside).toBe(true)
})

test('moving lines animate, unless the learner prefers less motion', async ({ browser }) => {
  const moving = async (reducedMotion: 'reduce' | 'no-preference') => {
    const page = await browser.newPage({ reducedMotion })
    await open(page, 'compound-components')
    const dots = await page.locator('svg circle[r="5"]').count()
    await page.getByRole('button', { name: 'Next step' }).click()
    await expect(status(page)).toContainText('Step 2')
    await page.close()
    return dots
  }
  expect(await moving('no-preference')).toBeGreaterThan(0)
  expect(await moving('reduce')).toBe(0)
})
