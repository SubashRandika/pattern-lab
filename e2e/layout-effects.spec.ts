import { expect, test, type Page } from '@playwright/test'
import { openPlayground, preview, replaceCode } from './playground-helpers'
import { lessons, sample } from './prove-helpers'

// What the browser paints, and when, only a browser can show.

const lesson = lessons.find((l) => l.id === 'layout-effects')!
const slow = (ms: number) => `for (const t = Date.now(); Date.now() - t < ${ms};);`
const tank = (page: Page, n: number) => preview(page).getByRole('button', { name: `Tank ${n}` })
const label = (page: Page) => preview(page).locator('.label')

/** Runs the code in one file of the playground, and waits until the preview shows it. */
async function run(page: Page, file: string, code: string, marker: string) {
  await page.getByRole('tab', { name: file }).click()
  await replaceCode(page, code.replace(/<(p|div|h2)\b/, `<$1 data-run="${marker}"`))
}

/** Puts another label into the map, and chooses a tank until the new code answers: the old preview stays until then. */
async function runLabel(page: Page, code: string, marker: string, n: number) {
  await run(page, 'tank-label.tsx', code, marker)
  await expect(async () => {
    await tank(page, n).click()
    await expect(preview(page).locator(`[data-run="${marker}"]`)).toBeVisible({ timeout: 1000 })
  }).toPass()
}

/** Looks at the preview just before each paint: where the label or heading was, and after how long. */
async function watch(page: Page, selector: string) {
  await preview(page).locator('body').evaluate((body, selector) => {
    const seen: { x: number; ms: number }[] = []
    Object.assign(globalThis, { seen })
    let start = 0
    body.addEventListener('click', () => { start = performance.now(); seen.length = 0 }, { capture: true })
    const look = () => {
      const node = body.querySelector(selector), x = node && Math.round(node.getBoundingClientRect().x)
      if (start && x !== null && seen.at(-1)?.x !== x) seen.push({ x, ms: Math.round(performance.now() - start) })
      requestAnimationFrame(look)
    }
    requestAnimationFrame(look)
  }, selector)
  return () => preview(page).locator('body').evaluate(() => (globalThis as unknown as { seen: { x: number; ms: number }[] }).seen)
}

/** Whether the label is inside the map. */
const fits = (page: Page) => label(page).evaluate((node) => {
  const map = node.parentElement!.getBoundingClientRect(), box = node.getBoundingClientRect()
  return box.left >= map.left && box.right <= map.right
})

test('each label fits on the map, whichever tank came before', async ({ page }) => {
  await openPlayground(page, 'layout-effects')
  for (const [n, text] of [[1, 'Jellyfish'], [3, 'Sharks'], [2, 'Rays'], [3, 'Sharks'], [1, 'Jellyfish']] as const) {
    await tank(page, n).click()
    await expect(label(page)).toContainText(text)
    expect(await fits(page), text).toBe(true)
  }
})

for (const [file, places] of [['tank-label.tsx', 1], ['code-2.tsx', 2]] as const)
  test(`with slow renders, the label from ${file} is painted in ${places} place${places > 1 ? 's' : ''}`, async ({ page }) => {
    await openPlayground(page, 'layout-effects')
    await runLabel(page, sample(lesson, file).replace('  const label =', `  ${slow(400)}\n  const label =`), 'slow', 2)
    const seen = await watch(page, '.label')
    await tank(page, 3).click()
    await expect.poll(async () => (await label(page).textContent()) === 'Sharks, feeding at 14:00' && fits(page)).toBe(true)
    const shown = await seen()
    // The label of tank 2 is still there until the new one is painted, so look only at what came after the click's own render.
    expect(shown.filter(({ ms }) => ms >= 400)).toHaveLength(places)
  })

test('always on the right, the sharks are cut off; measured where it is now, the jellyfish are', async ({ page }) => {
  await openPlayground(page, 'layout-effects')
  await runLabel(page, sample(lesson, 'code-1.tsx'), 'one', 3)
  expect(await fits(page)).toBe(false)
  await runLabel(page, sample(lesson, 'mistake-place-wrong.tsx'), 'two', 3)
  expect(await fits(page)).toBe(true)
  await tank(page, 1).click()
  await expect(label(page)).toContainText('Jellyfish')
  expect(await fits(page)).toBe(false)
})

test('after a click, a slow layout effect and a slow effect both hold the page back; work after the paint does not', async ({ page }) => {
  test.setTimeout(60_000)
  await openPlayground(page, 'layout-effects')
  const wrong = sample(lesson, 'mistake-unseen-wrong.tsx')
  const versions = { layout: wrong, effect: wrong.replaceAll('useLayoutEffect', 'useEffect'), later: sample(lesson, 'mistake-unseen-right.tsx') }
  const after: Record<string, number> = {}
  for (const [name, code] of Object.entries(versions)) {
    await run(page, 'aquarium-map.tsx', `${code.replace("import { ", "import { useState, ")}
const work = () => { ${slow(400)} }
export function AquariumMap() {
  const [open, setOpen] = useState(false)
  return <><button onClick={() => setOpen(true)}>Open {${JSON.stringify(name)}}</button>{open && <TankPage tank={{ id: 1, text: 'Rays', x: 1, y: 1 }} prepareTour={work} />}</>
}`, name)
    const open = preview(page).getByRole('button', { name: `Open ${name}` })
    await expect(open).toBeVisible()
    const seen = await watch(page, 'h2')
    await open.click()
    await expect(preview(page).getByRole('heading', { name: 'Rays' })).toBeVisible()
    after[name] = (await seen())[0]!.ms
  }
  expect(after.layout).toBeGreaterThanOrEqual(400)
  expect(after.effect).toBeGreaterThanOrEqual(400)
  expect(after.later).toBeLessThan(200)
})

test('the style library, and CSS that comes after the measuring', async ({ page }) => {
  await openPlayground(page, 'layout-effects')
  const widths = async (name: string, file: string) => {
    await run(page, 'aquarium-map.tsx', `${sample(lesson, file)}
export const AquariumMap = () => <BigLetters><Sign text="Sharks ${name}" /></BigLetters>`, name)
    const sign = preview(page).getByText(`Sharks ${name}`)
    await expect(sign).toBeVisible()
    return [parseInt((await preview(page).getByRole('status').textContent())!), await sign.evaluate((node) => (node as HTMLElement).offsetWidth)]
  }
  const [said, is] = await widths('late', 'mistake-css-wrong.tsx')
  expect(said).toBeLessThan(is! / 1.5)
  const [saidRight, isRight] = await widths('early', 'mistake-css-right.tsx')
  expect(saidRight).toBe(isRight)
  await run(page, 'aquarium-map.tsx', `${sample(lesson, 'use-css.tsx')}
export const AquariumMap = () => <p><Sign>Rays</Sign></p>`, 'library')
  await expect(preview(page).getByText('Rays')).toHaveCSS('font-size', '32px')
})

test('the log is scrolled to its end', async ({ page }) => {
  await openPlayground(page, 'layout-effects')
  await run(page, 'aquarium-map.tsx', `import { useState } from 'react'
${sample(lesson, 'feeding-log.tsx')}
export function AquariumMap() {
  const [count, setCount] = useState(12)
  return <><button onClick={() => setCount(count + 1)}>Feed</button><FeedingLog entries={Array.from({ length: count }, (_, n) => 'Meal ' + (n + 1))} /></>
}`, 'log')
  await expect(preview(page).getByText('Meal 12')).toBeInViewport()
  await preview(page).getByRole('button', { name: 'Feed' }).click()
  await expect(preview(page).getByText('Meal 13')).toBeInViewport()
})
