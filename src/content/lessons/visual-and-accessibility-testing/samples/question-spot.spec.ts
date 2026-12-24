import { expect, test } from '@playwright/test'

test('the box office looks right', async ({ page }) => {
  await page.goto('/box-office')
  await expect(page.getByRole('heading')).toHaveText('The Tempest')
  const main = page.getByRole('main')
  await expect(main).toHaveScreenshot('main.png')
})
