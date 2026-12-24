import { expect, test } from '@playwright/test'

test('the page looks right', async ({ page }) => {
  await page.goto('/box-office')
  await expect(page).toHaveScreenshot('loose.png', {
    maxDiffPixelRatio: 0.05,
  })
})
