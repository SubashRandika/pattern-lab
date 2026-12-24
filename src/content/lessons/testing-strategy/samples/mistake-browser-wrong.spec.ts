import { expect, test } from '@playwright/test'

const cases = [
  { players: '1', hour: 17, price: '€16.00' },
  { players: '2', hour: 16, price: '€10.00' },
  { players: '2', hour: 17, price: '€16.00' },
  { players: '6', hour: 21, price: '€48.00' },
]

for (const { players, hour, price } of cases) {
  test(`${players} at ${hour}:00 pay ${price}`, async ({ page }) => {
    await page.goto(`/?hour=${hour}`)
    await page.getByLabel('Players').selectOption(players)
    await expect(page.getByText(price)).toBeVisible()
  })
}
