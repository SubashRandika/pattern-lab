import { expect, test, type Locator, type Page } from '@playwright/test'
import { topics } from '../src/content/topics'

const visualize = async (page: Page, lesson = 'compound-components') => {
  await page.goto(`/patterns/${lesson}/visualize`)
  await expect(page.getByRole('button', { name: 'Play', exact: true })).toBeVisible()
}
const background = (part: Locator) => part.evaluate((e) => getComputedStyle(e).backgroundColor)
const none = 'rgba(0, 0, 0, 0)'

test('pointing at a part in the text marks it in the diagram and the code', async ({ page }) => {
  await visualize(page)
  const inCode = page.locator('pre .code-name')
  const tabs = inCode.filter({ hasText: /^Tabs$/ }).first()
  const panel = inCode.filter({ hasText: /^Panel$/ }).first()
  await page.getByRole('button', { name: 'Step 2: Tabs shares its state' }).click()
  expect(await background(tabs)).toBe(none)
  await page.getByRole('status').locator('.shape-name', { hasText: 'Tabs' }).hover()
  expect(await background(tabs)).not.toBe(none)
  expect(await background(panel)).toBe(none)
  await expect(page.getByRole('button', { name: /^Tabs / })).toHaveCSS('opacity', '1')
  await expect(page.getByRole('button', { name: /^App / })).toHaveCSS('opacity', '0.3')
})

test('selecting a part by keyboard marks it in the code too', async ({ page }) => {
  await visualize(page)
  const list = page.locator('pre .code-name').filter({ hasText: /^TabList$/ }).first()
  await page.getByRole('button', { name: /^TabList/ }).focus()
  expect(await background(list)).toBe(none)
  await page.keyboard.press('Enter')
  expect(await background(list)).not.toBe(none)
})

test('a name inside a string is ordinary text, and a definition has its shape beside it', async ({ page }) => {
  await visualize(page)
  const line = (text: string) => page.locator('pre .code-line').filter({ hasText: text })
  await expect(line('throw new Error').locator('.code-name')).toHaveCount(0)
  await expect(line('export function Panel(').locator('svg[data-shape=triangle]')).toHaveCount(1)
  await expect(line('<Panel id="code">').locator('svg')).toHaveCount(0)
})

test('a function that React calls is drawn running, not just taking part', async ({ page }) => {
  await visualize(page, 'state-reducer')
  await page.getByRole('button', { name: 'Step 4: The rule is asked first' }).click()
  await expect(page.getByRole('button', { name: /^limitReducer .*runs$/ })).toBeVisible()
})

test('text, diagram and code are all on screen on a small laptop', async ({ page }) => {
  // Every step of every visualization: this grows with each batch.
  test.setTimeout(180_000)
  await page.setViewportSize({ width: 1280, height: 760 })
  for (const lesson of topics.filter((t) => t.sections.includes('visualize')).map((t) => t.id)) {
    await visualize(page, lesson)
    const steps = await page.getByRole('list', { name: 'Steps', exact: true }).getByRole('button').count()
    const whole = { ratio: 1 }
    for (let i = 1; i <= steps; i++) {
      if (i > 1) await page.getByRole('button', { name: 'Next step' }).click()
      await expect(page.getByRole('button', { name: 'Next step' })).toBeInViewport(whole)
      await expect(page.getByRole('button', { name: 'Play', exact: true })).toBeInViewport(whole)
      await expect(page.getByRole('group', { name: /^Diagram/ })).toBeInViewport(whole)
      await expect(page.getByRole('region', { name: /^Code:/ })).toBeInViewport(whole)
    }
  }
})

test('the overview opens with the lesson the learner was in, told in its own shapes', async ({ page }) => {
  await page.goto('/patterns/state-reducer/concept')
  await page.getByRole('link', { name: 'Lab Overview' }).click()
  const title = page.getByRole('heading', { level: 1 })
  await expect(title).toHaveText('useToggle proposes a change. limitReducer has the last word.')
  await expect(title.locator('.shape-name[data-shape=circle]')).toHaveText('limitReducer')
})

test('the playground shows the same shapes beside definitions', async ({ page }) => {
  await page.goto('/patterns/compound-components/playground')
  await expect(page.locator('.cm-shapes [data-shape=square]')).toBeVisible({ timeout: 15_000 })
})
