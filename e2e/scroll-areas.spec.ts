import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

// Text and tables that scroll by themselves. The keyboard has to reach all of them, without a stop where nothing scrolls.

test('the hints of a playground can be read to the end with the keyboard, in a low window', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 760 })
  await page.goto('/patterns/memoization/playground')
  const hints = page.getByRole('group', { name: 'Try this' })
  await page.getByRole('button', { name: /^Lesson sections/ }).focus()
  await page.keyboard.press('Tab')
  await expect(hints).toBeFocused()
  await page.keyboard.press('End')
  await expect(page.getByText('Press Ctrl + Enter to run it now.')).toBeInViewport({ ratio: 1 })
  // The editor scrolls too, and takes the focus in its own way.
  const { violations } = await new AxeBuilder({ page }).exclude('.cm-scroller').analyze()
  expect(violations).toEqual([])

  await page.setViewportSize({ width: 1280, height: 1300 })
  await expect(hints).toHaveCount(0)
})

test('a wide table can be read to its last column with the keyboard, on a phone', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 })
  await page.goto('/patterns/web-workers/concept')
  const table = page.getByRole('group', { name: /^Table: / }).first()
  await table.focus()
  await page.keyboard.press('ArrowRight')
  await expect.poll(() => table.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0)
  const { violations } = await new AxeBuilder({ page }).analyze()
  expect(violations).toEqual([])

  await page.setViewportSize({ width: 1280, height: 800 })
  await expect(page.getByRole('group', { name: /^Table: / })).toHaveCount(0)
})

test('a lesson says where its topic comes from, in one sentence', async ({ page }) => {
  await page.goto('/patterns/monorepos-and-packages')
  await expect(page.getByText('Comes from a library', { exact: true })).toBeVisible()
})
