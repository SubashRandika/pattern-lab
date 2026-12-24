import { expect, test } from '@playwright/test'

test('Pay, while there are seats', async ({ page }) => {
  await page.goto('/box-office')
  const pay = page.getByRole('button', { name: 'Pay €24' })
  await expect(pay).toHaveScreenshot('pay.png')
})

test('Pay, when all is sold out', async ({ page }) => {
  await page.goto('/box-office?left=0')
  const pay = page.getByRole('button', { name: 'Pay €24' })
  await expect(pay).toHaveScreenshot('pay-sold-out.png')
})

test('the page, whatever the number of seats', async ({ page }) => {
  await page.goto('/box-office')
  await expect(page).toHaveScreenshot('page.png', {
    mask: [page.getByText('seats left')],
  })
})
