import { expect, test, type Page } from '@playwright/test'
import { openPlayground, output, preview, replaceCode } from './playground-helpers'
import { checks, lessons, openChallenge, sample, tryCode } from './prove-helpers'

// What an observer reports, what a frame may do, and how a layout reacts to its width, only a browser can show.

const lesson = lessons.find((l) => l.id === 'browser-apis')!

async function previewFrame(page: Page) {
  return (await page.locator('iframe[title="Preview of your code"]').elementHandle().then((element) => element!.contentFrame()))!
}

/** A sample of the lesson, as the playground's entry. */
const asEntry = (file: string, name: string) => sample(lesson, file).replace(`export function ${name}(`, 'export function LongReadPage(')

test('in the playground’s frame, Share is refused, and so is copying the link', async ({ page }) => {
  await openPlayground(page, 'browser-apis')
  const app = preview(page)
  await expect(app.getByRole('link', { name: 'Maps in a small brain' })).toBeVisible()
  await app.getByRole('button', { name: 'Share' }).click()
  await app.getByRole('button', { name: 'Copy the link instead' }).click()
  await expect(app.getByRole('status')).toHaveText('The browser did not let us copy. The address is in the address bar.')
})

test('the contents marks the section that reaches the top of the window', async ({ page }) => {
  await openPlayground(page, 'browser-apis')
  const app = preview(page)
  await expect(app.getByRole('link', { name: 'Counting to four' })).toBeVisible()
  const frame = await previewFrame(page)
  await frame.evaluate(() => document.getElementById('counting')!.scrollIntoView())
  await expect(app.getByRole('link', { name: 'Counting to four' })).toHaveAttribute('aria-current', 'true')
  await frame.evaluate(() => document.getElementById('maps')!.scrollIntoView())
  await expect(app.getByRole('link', { name: 'Maps in a small brain' })).toHaveAttribute('aria-current', 'true')
})

test('in the playground’s frame, without root: document, the browser ignores rootMargin, and the contents marks a later section', async ({ page }) => {
  await openPlayground(page, 'browser-apis')
  await page.getByRole('tab', { name: 'use-current-section.ts' }).click()
  await replaceCode(page, `console.log('without a root')\n${sample(lesson, 'use-current-section.ts').replace('root: document, ', '')}`)
  await expect(output(page).getByText('without a root')).toBeVisible()
  const app = preview(page)
  await expect(app.getByRole('link', { name: 'Counting to four' })).toBeVisible()
  const frame = await previewFrame(page)
  await frame.evaluate(() => document.getElementById('counting')!.scrollIntoView())
  await expect(app.locator('a[aria-current="true"]')).toBeVisible()
  await page.waitForTimeout(500)
  await expect(app.getByRole('link', { name: 'Counting to four' })).not.toHaveAttribute('aria-current', 'true')
})

test('an observer reports every element it begins to watch once, in one call, also when out of view', async ({ page }) => {
  await openPlayground(page, 'browser-apis')
  await replaceCode(page, asEntry('question-first.tsx', 'Figures'))
  await expect(output(page).getByText('hive false, comb false')).toBeVisible()
  await page.waitForTimeout(500)
  await expect(output(page).getByText(/hive|comb/)).toHaveCount(1)
})

test('observe(null) throws a TypeError', async ({ page }) => {
  await openPlayground(page, 'browser-apis')
  const frame = await previewFrame(page)
  const thrown = await frame.evaluate(() => {
    try { new IntersectionObserver(() => {}).observe(null as unknown as Element) } catch (error) { return (error as Error).name }
    return 'nothing'
  })
  expect(thrown).toBe('TypeError')
})

test('a ref callback written in the JSX makes the count climb about 60 times a second; made once, it counts one arrival', async ({ page }) => {
  await openPlayground(page, 'browser-apis')
  const app = preview(page)
  for (const [file, check] of [['mistake-observer-wrong.tsx', (n: number) => n > 30], ['mistake-observer-right.tsx', (n: number) => n === 1]] as const) {
    await replaceCode(page, asEntry(file, 'HiveDiagram').replace('<figure ', `<figure data-file="${file}" `))
    const figure = app.locator(`figure[data-file="${file}"]`)
    await expect(figure).toBeVisible()
    await page.waitForTimeout(1000)
    const reached = Number(await figure.getAttribute('data-reached'))
    expect(check(reached), `${file} reached ${reached} times in a second`).toBe(true)
  }
})

test('a container query gives two columns in a wide box, and one in a narrow box, without JavaScript', async ({ page }) => {
  await openPlayground(page, 'browser-apis')
  await replaceCode(page, `${sample(lesson, 'mistake-css-right.tsx')}
export function LongReadPage() {
  return (
    <>
      <div style={{ width: 600 }} data-width="wide"><FactBox facts={['60,000 bees in a hive', 'Six-sided cells']} /></div>
      <div style={{ width: 300 }} data-width="narrow"><FactBox facts={['60,000 bees in a hive', 'Six-sided cells']} /></div>
    </>
  )
}`)
  const app = preview(page)
  await expect(app.locator('[data-width="narrow"] li').first()).toBeVisible()
  const columns = (width: string) => app.locator(`[data-width="${width}"] ul`).evaluate((list) => getComputedStyle(list).gridTemplateColumns.split(' ').length)
  expect(await columns('wide')).toBe(2)
  expect(await columns('narrow')).toBe(1)
})

test('in the real sandbox, each wrong long read fails its own check, and the solution passes', async ({ page }) => {
  test.setTimeout(150_000)
  await openChallenge(page, lesson)
  const failing = {
    'watches-only-the-first': 'Sections that arrive after the page are watched too',
    'observer-at-every-render': 'One observer watches every section, and it is made once',
    'never-stops': 'When the article leaves, nothing is watched any more',
    'no-way-round': 'Where there is no share sheet, Share copies the address',
    'cancel-is-a-failure': 'Closing the share sheet shows nothing, and a refusal offers to copy',
  }
  for (const [file, name] of Object.entries(failing)) {
    await tryCode(page, sample(lesson, `challenge/wrong/${file}.tsx`), '6 of 7 checks pass')
    await expect(checks(page).getByRole('list', { name: 'Results of each check' }).getByRole('listitem').first()).toContainText(name)
  }
  await tryCode(page, sample(lesson, 'challenge/solution/long-read.tsx'), 'All 7 checks pass')
  await tryCode(page, sample(lesson, 'challenge/starter/long-read.tsx'), '3 of 7 checks pass')
})
