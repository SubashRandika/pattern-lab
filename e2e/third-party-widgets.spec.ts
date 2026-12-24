import { expect, test, type Page } from '@playwright/test'
import { openPlayground, preview, replaceCode } from './playground-helpers'
import { checks, lessons, openChallenge, sample, tryCode } from './prove-helpers'

// What the reader is told to try, in the real sandbox.

const lesson = lessons.find((l) => l.id === 'third-party-widgets')!
const press = (page: Page, name: string) => preview(page).getByRole('button', { name, exact: true }).click()
const heron = (page: Page) => preview(page).getByText('● Heron')
const place = async (page: Page) => (await heron(page).boundingBox())!.x

/** Changes `SightingsMap`, and waits until the preview runs it. */
async function change(page: Page, from: string, to: string) {
  await page.getByRole('tab', { name: 'sightings-map.tsx' }).click()
  await replaceCode(page, sample(lesson, 'sightings-map.tsx').replace(from, to).replace('<div ref', '<div data-run="changed" ref'))
  await expect(preview(page).locator('[data-run="changed"]')).toBeAttached()
}

test('the zoom stays through a new bird and a click on the map', async ({ page }) => {
  await openPlayground(page, 'third-party-widgets')
  const first = await place(page)
  await press(page, 'Zoom in')
  const zoomed = await place(page)
  expect(zoomed).not.toBe(first)
  await press(page, 'Report a bird')
  await expect(preview(page).getByText('● Swift')).toBeVisible()
  await heron(page).click()
  await expect(preview(page).getByRole('status')).toContainText('By the pond')
  expect(await place(page)).toBe(zoomed)
})

test('with the birds in the first effect, a new bird loses the zoom', async ({ page }) => {
  await openPlayground(page, 'third-party-widgets')
  const first = await place(page)
  await change(page, '}, [])', '}, [sightings])')
  await press(page, 'Zoom in')
  expect(await place(page)).not.toBe(first)
  await press(page, 'Report a bird')
  await expect(preview(page).getByText('● Swift')).toBeVisible()
  expect(await place(page)).toBe(first)
})

test('a word inside the box is nowhere, because the library emptied it', async ({ page }) => {
  await openPlayground(page, 'third-party-widgets')
  await change(page, '<div ref={box} />', '<div ref={box}>Hello</div>')
  await expect(heron(page)).toBeVisible()
  await expect(preview(page).getByText('Hello')).toHaveCount(0)
})

test('in the real sandbox, each wrong song box fails its own check, and the solution passes', async ({ page }) => {
  test.setTimeout(150_000)
  await openChallenge(page, lesson)
  const failing = {
    'one-effect-for-both': 'A new speed does not start the song again',
    'new-player-for-each-song': 'A new song goes to the same player',
    'keeps-the-first-function': 'When a song ends, the newest onEnd is called, once',
    'made-only-once': 'In Strict Mode, exactly one player works in the end',
    'title-in-the-box': 'The title and the player are both there after a new song',
  }
  for (const [file, name] of Object.entries(failing)) {
    await tryCode(page, sample(lesson, `challenge/wrong/${file}.tsx`), '6 of 7 checks pass')
    await expect(checks(page).getByRole('list', { name: 'Results of each check' }).getByRole('listitem').first()).toContainText(name)
  }
  await tryCode(page, sample(lesson, 'challenge/solution/song-box.tsx'), 'All 7 checks pass')
})
