import { expect, test } from '@playwright/test'

test('books a seat', async ({ page }) => {
  await page.goto('/box-office')
  await page.getByRole('button', { name: 'Pay €24' }).click()
  await expect(page.getByRole('status')).toHaveText('Your seat is booked')
})

test('fits on a narrow screen', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 })
  await page.goto('/box-office')
  const extra = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth,
  )
  expect(extra).toBe(0)
})
