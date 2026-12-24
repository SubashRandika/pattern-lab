import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

test('axe finds no fault in the box office', async ({ page }) => {
  await page.goto('/box-office')
  const { violations } = await new AxeBuilder({ page }).analyze()
  expect(violations).toEqual([])
})

test('Pay is a button that the Tab key reaches', async ({ page }) => {
  await page.goto('/box-office')
  await page.keyboard.press('Tab')
  await expect(page.getByRole('button', { name: 'Pay €24' })).toBeFocused()
})
