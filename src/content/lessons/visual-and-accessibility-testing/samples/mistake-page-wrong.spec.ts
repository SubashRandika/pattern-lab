import { expect, test } from '@playwright/test'

test('Pay looks right', async ({ page }) => {
  await page.goto('/box-office')
  await expect(page).toHaveScreenshot('box-office.png')
})
