import { expect, test, type Page } from '@playwright/test'
import { openPlayground, output, preview, replaceCode } from './playground-helpers'
import { lessons, sample } from './prove-helpers'

const lesson = lessons.find((l) => l.id === 'effect-events')!
const slider = (page: Page, name: string) => preview(page).getByRole('slider', { name })
const beats = async (page: Page) => Number(/\d+/.exec((await preview(page).getByText(/^Beats: /).textContent())!)![0])

/** Puts another metronome into the room, and waits until it runs: the old preview stays until then. */
async function run(page: Page, code: string, marker: string) {
  await page.getByRole('tab', { name: 'metronome.tsx' }).click()
  await replaceCode(page, code.replace('<p>', `<p data-run="${marker}">`))
  await expect(preview(page).locator(`[data-run="${marker}"]`)).toBeVisible()
}

/** Moves the volume for about three seconds without a rest, and says how many beats came meanwhile. */
async function dragVolume(page: Page) {
  await slider(page, 'Volume').focus()
  const before = await beats(page)
  await slider(page, 'Volume').evaluate(async (input: HTMLInputElement) => {
    const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!
    for (let n = 1; n <= 60; n++) {
      set.call(input, String(n))
      input.dispatchEvent(new Event('input', { bubbles: true }))
      await new Promise((done) => setTimeout(done, 50))
    }
  })
  return (await beats(page)) - before
}

test('the beat goes on while the volume moves, and stops when the volume is in the list', async ({ page }) => {
  await openPlayground(page, 'effect-events')
  await expect(preview(page).getByText('Beats: 1')).toBeVisible()
  expect(await dragVolume(page)).toBeGreaterThanOrEqual(4)
  await expect(output(page)).toContainText('Click at volume 60')

  await run(page, sample(lesson, 'metronome-1.tsx'), 'listed')
  expect(await dragVolume(page)).toBeLessThanOrEqual(1)
  await expect.poll(() => beats(page)).toBeGreaterThanOrEqual(2)
})

test('with an empty list, the tempo does nothing', async ({ page }) => {
  await openPlayground(page, 'effect-events')
  const code = sample(lesson, 'metronome.tsx')
  for (const [marker, list, least, most] of [['follows', '[bpm]', 6, 20], ['ignores', '[]', 2, 5]] as const) {
    await run(page, code.replace('[bpm]', list), marker)
    await slider(page, 'Tempo').press('End')
    await expect(preview(page).getByText('Tempo: 200')).toBeVisible()
    const before = await beats(page)
    await page.waitForTimeout(2100)
    const came = (await beats(page)) - before
    expect(came, marker).toBeGreaterThanOrEqual(least)
    expect(came, marker).toBeLessThanOrEqual(most)
  }
})
