import { expect, test } from '@playwright/test'

test('a visitor books a lane, and finds the booking', async ({ page }) => {
  await page.goto('/')
  await page.getByLabel('Players').selectOption('3')
  await page.getByRole('button', { name: 'Book a lane' }).click()
  await expect(page.getByRole('status')).toContainText('is yours')

  await page.getByRole('link', { name: 'My bookings' }).click()
  await expect(page.getByRole('listitem')).toHaveText('Lane 4, 3 players')
})
