import { expect, test, type Page } from '@playwright/test'
import { openPlayground, preview, replaceCode } from './playground-helpers'
import { checks, lessons, openChallenge, sample, tryCode } from './prove-helpers'

// What the reader is told to try, in the real sandbox.

const lesson = lessons.find((l) => l.id === 'real-time-ui')!
const press = (page: Page, name: string) => preview(page).getByRole('button', { name, exact: true }).click()
const status = (page: Page) => preview(page).getByRole('status')
const items = (page: Page) => preview(page).getByRole('listitem')

/** Changes one file. A mark in the heading shows that the preview runs it. */
async function change(page: Page, file: string, from: string, to: string) {
  await page.getByRole('tab', { name: 'kitchen-page.tsx' }).click()
  await replaceCode(page, sample(lesson, 'kitchen-page.tsx').replace('Orders to cook', 'Orders, changed'))
  await page.getByRole('tab', { name: file }).click()
  await replaceCode(page, sample(lesson, file).replace(from, to))
  await expect(preview(page).getByRole('heading', { name: 'Orders, changed' })).toBeVisible()
  await expect(page.getByText('Up to date', { exact: true })).toBeVisible()
  await expect(status(page)).toHaveText('Live')
}
async function orderInABreak(page: Page) {
  await press(page, 'Cut the Wi-Fi')
  await expect(status(page)).toHaveText('No connection. New orders may be missing.')
  await press(page, 'A guest orders')
  await press(page, 'Bring the Wi-Fi back')
  await expect(status(page)).toHaveText('Live')
}

test('an order of the break appears with the connection, and one that comes twice is one line', async ({ page }) => {
  await openPlayground(page, 'real-time-ui')
  await expect(status(page)).toHaveText('Live')
  await orderInABreak(page)
  await expect(items(page)).toHaveCount(3)
  await press(page, 'An order comes twice')
  await expect(items(page)).toHaveCount(4)
  await page.waitForTimeout(500)
  await expect(items(page)).toHaveCount(4)
  await press(page, 'Served: Soup, table 4')
  await expect(items(page)).toHaveCount(3)
})

test('without a new copy, the page is live again and the order is missing', async ({ page }) => {
  await openPlayground(page, 'real-time-ui')
  await change(page, 'use-orders.ts', 'onOpen: catchUp', "onOpen: () => setStatus('live')")
  await orderInABreak(page)
  await page.waitForTimeout(1200)
  await expect(items(page)).toHaveCount(0)
})

test('without the version, an order that comes twice is still one line', async ({ page }) => {
  await openPlayground(page, 'real-time-ui')
  await change(page, 'merge-orders.ts', '    if (old && old.version >= order.version) continue\n', '')
  await press(page, 'An order comes twice')
  await expect(items(page)).toHaveCount(3)
  await page.waitForTimeout(500)
  await expect(items(page)).toHaveCount(3)
})

test('in the real sandbox, each wrong pass screen fails its own check, and the solution passes', async ({ page }) => {
  test.setTimeout(150_000)
  await openChallenge(page, lesson)
  const failing = {
    'copy-replaces-all': 'A dish that arrives before the copy stays',
    'ignores-the-version': 'An older message changes nothing',
    'loads-only-once': 'After a break, nothing is missing',
    'live-too-early': 'It says Live only when it has a copy, and a connection',
    'old-copy-says-live': 'It says Live only when it has a copy, and a connection',
    'never-stops': 'When it leaves, it stops listening',
  }
  for (const [file, name] of Object.entries(failing)) {
    await tryCode(page, sample(lesson, `challenge/wrong/${file}.tsx`), '6 of 7 checks pass')
    await expect(checks(page).getByRole('list', { name: 'Results of each check' }).getByRole('listitem').first()).toContainText(name)
  }
  await tryCode(page, sample(lesson, 'challenge/solution/pass-screen.tsx'), 'All 7 checks pass')
})
