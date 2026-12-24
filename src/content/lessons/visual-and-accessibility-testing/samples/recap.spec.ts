import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

test('a seat can be booked, and it looks right', async ({ page }) => {
  await page.goto('/box-office')
  const pay = page.getByRole('button', { name: 'Pay €24' })

  // One part looks as it did when somebody last approved it.
  await expect(pay).toHaveScreenshot('pay.png')

  // A tool finds the faults that a tool can find.
  const { violations } = await new AxeBuilder({ page }).analyze()
  expect(violations).toEqual([])

  // Real keys reach the button, and work.
  await page.keyboard.press('Tab')
  await expect(pay).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('status')).toHaveText('Your seat is booked')
})
