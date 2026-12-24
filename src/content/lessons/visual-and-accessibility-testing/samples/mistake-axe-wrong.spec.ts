import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

test('the box office is accessible', async ({ page }) => {
  await page.goto('/box-office')
  const { violations } = await new AxeBuilder({ page }).analyze()
  expect(violations).toEqual([])
})
