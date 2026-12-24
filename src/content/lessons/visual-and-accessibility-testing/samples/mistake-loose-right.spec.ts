import { expect, test } from '@playwright/test'

test('the page looks right', async ({ page }) => {
  await page.goto('/box-office')
  await expect(page).toHaveScreenshot('strict.png', {
    mask: [page.getByText('seats left')],
  })
})
