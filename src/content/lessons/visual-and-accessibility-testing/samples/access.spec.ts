import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

test('axe finds no fault', async ({ page }) => {
  await page.goto('/box-office')
  const { violations, incomplete } = await new AxeBuilder({ page }).analyze()
  expect(violations).toEqual([])
  expect(incomplete).toEqual([])
})

test('books a seat with the keyboard', async ({ page }) => {
  await page.goto('/box-office')
  await page.keyboard.press('Tab')
  await expect(page.getByRole('button', { name: 'Pay €24' })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('status')).toHaveText('Your seat is booked')
})
