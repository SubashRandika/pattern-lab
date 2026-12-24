import { expect, test } from '@playwright/test'

test('Pay looks right', async ({ page }) => {
  await page.goto('/box-office')
  const pay = page.getByRole('button', { name: 'Pay €24' })
  await expect(pay).toHaveScreenshot('pay-button.png')
})
