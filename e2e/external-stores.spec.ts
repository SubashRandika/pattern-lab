import { expect, test, type Page } from '@playwright/test'
import { openPlayground, preview, replaceCode } from './playground-helpers'
import { checks, lessons, openChallenge, sample, tryCode } from './prove-helpers'

// React pauses between slow components only as a browser lets it. That one page never shows two prices for one lot is checked here, in Edge.

const lesson = lessons.find((l) => l.id === 'external-stores')!

test('the room bids by itself, and each row, the total and the favourite follow', async ({ page }) => {
  await openPlayground(page, 'external-stores')
  const app = preview(page)
  await app.getByRole('button', { name: 'Bid 110 for Globe 1', exact: true }).click()
  await expect(app.getByRole('button', { name: 'Bid 120 for Globe 1', exact: true })).toBeVisible()
  await expect(app.getByText('All lots together: 20010 euros')).toBeVisible()
  await expect(app.getByText('Most bids: Globe 1')).toBeVisible()

  const room = app.getByRole('button', { name: 'Bids from the room' })
  await room.click()
  const total = async () => Number(/\d+/.exec((await app.getByText(/^All lots together/).textContent())!)![0])
  await expect.poll(total).toBeGreaterThanOrEqual(20040)
  await room.click()
  const last = await total()
  await page.waitForTimeout(1000)
  expect(await total()).toBe(last)
})

/** Twelve slow rows that show the price of lot 7, rendered in a transition, with a bid in the middle. */
const slowRows = (name: string, usePrice: string) => `
import { memo, startTransition, useEffect, useState } from 'react'
import { auction, placeBid } from './auction'
import { useStore } from './use-store'

const read = () => auction.get().lots[7]!.price
${usePrice}
const Row = memo(function Row() {
  const price = usePrice()
  const end = performance.now() + 12
  while (performance.now() < end) {}
  return <li>{price}</li>
})
export function AuctionPage() {
  const [open, setOpen] = useState(false)
  function show() {
    startTransition(() => setOpen(true))
    setTimeout(() => placeBid(7, 500), 45)
  }
  return <><button onClick={show}>Show ${name}</button><ul>{open && Array.from({ length: 12 }, (_, i) => <Row key={i} />)}</ul></>
}
`
async function pricesOnPage(page: Page, name: string, usePrice: string) {
  await openPlayground(page, 'external-stores')
  await replaceCode(page, slowRows(name, usePrice))
  const app = preview(page)
  await app.getByRole('button', { name: `Show ${name}` }).click()
  await expect(app.getByRole('listitem')).toHaveCount(12)
  await page.waitForTimeout(300)
  return new Set(await app.getByRole('listitem').allTextContents())
}

test('with an effect, one page shows two prices for one lot; with useSyncExternalStore it shows one', async ({ page }) => {
  expect(await pricesOnPage(page, 'effect', `function usePrice() {
  const [price, setPrice] = useState(read)
  useEffect(() => auction.subscribe(() => setPrice(read())), [])
  return price
}`)).toEqual(new Set(['100', '500']))
  expect(await pricesOnPage(page, 'store', 'const usePrice = () => useStore(auction, (state) => state.lots[7]!.price)')).toEqual(new Set(['500']))
})

test('in the real sandbox, each wrong store fails its own check, and the solution passes', async ({ page }) => {
  test.setTimeout(120_000)
  await openChallenge(page, lesson)
  const failing = {
    'whole-state': 'A change runs only the parts that chose it',
    'misses-a-change': 'A change before the part has subscribed is not missed',
    'subscribes-again': 'Rendering again does not subscribe again',
    'never-leaves': 'A part that has left is no longer told',
    'always-tells': 'A change that changes nothing tells nobody',
  }
  for (const [file, name] of Object.entries(failing)) {
    await tryCode(page, sample(lesson, `challenge/wrong/${file}.ts`), '6 of 7 checks pass')
    await expect(checks(page).getByRole('list', { name: 'Results of each check' }).getByRole('listitem').first()).toContainText(name)
  }
  await tryCode(page, sample(lesson, 'challenge/solution/store.ts'), 'All 7 checks pass')
})
