import { expect, test } from '@playwright/test'
import { openPlayground, preview } from './playground-helpers'
import { checks, lessons, openChallenge, sample, tryCode } from './prove-helpers'

// jsdom has one tab and never refuses to open its storage. What the lesson Persisting State says about a real browser is checked here, in Edge.

const lesson = lessons.find((l) => l.id === 'persisting-state')!

test('the storage event goes to the other tab only, and a storage has a limit', async ({ page, context }) => {
  type Heard = Window & { heard?: (string | null)[] }
  const other = await context.newPage()
  for (const tab of [page, other]) {
    await tab.goto('/settings')
    await tab.evaluate(() => {
      const heard: (string | null)[] = []
      ;(window as Heard).heard = heard
      window.addEventListener('storage', (event) => { if (event.key === 'zz-crossword') heard.push(event.newValue) })
    })
  }
  await other.evaluate(() => {
    localStorage.setItem('zz-crossword', 'DAY')
    localStorage.setItem('zz-crossword', 'DAY') // the same text again is no change
    localStorage.setItem('zz-crossword', 'PEN')
  })
  await expect.poll(() => page.evaluate(() => (window as Heard).heard)).toEqual(['DAY', 'PEN'])
  expect(await other.evaluate(() => (window as Heard).heard)).toEqual([])

  expect(await page.evaluate(() => {
    try {
      localStorage.setItem('zz-crossword', 'x'.repeat(6_000_000))
      return 'saved'
    } catch (error) {
      return (error as Error).name
    }
  })).toBe('QuotaExceededError')
})

test('the playground has no localStorage, and its puzzle survives an old save, a broken one and a full storage', async ({ page }) => {
  await openPlayground(page, 'persisting-state')
  const frame = (await page.locator('iframe[title="Preview of your code"]').elementHandle().then((element) => element!.contentFrame()))!
  expect(await frame.evaluate(() => {
    try {
      return String(localStorage.length)
    } catch (error) {
      return (error as Error).name
    }
  })).toBe('SecurityError')

  const app = preview(page)
  await app.getByLabel('1 across').fill('day')
  await app.getByRole('button', { name: 'Open the app again' }).click()
  await expect(app.getByLabel('1 across')).toHaveValue('DAY')
  await app.getByRole('button', { name: 'Open it with an old save' }).click()
  await expect(app.getByLabel('2 down')).toHaveValue('PEN')
  await app.getByRole('button', { name: 'Open it with a broken save' }).click()
  await expect(app.getByLabel('2 down')).toHaveValue('')
  await app.getByLabel('The storage is full').check()
  await app.getByLabel('3 across').fill('ice')
  await expect(app.getByRole('status')).toContainText('Not saved')
  await expect(app.getByLabel('3 across')).toHaveValue('ICE')
})

test('in the real sandbox, each wrong crossword fails its own check, and the solution passes', async ({ page }) => {
  test.setTimeout(120_000)
  await openChallenge(page, lesson)
  const failing = {
    'drops-old-saves': 'A save from the first version still opens',
    'saves-every-key': 'Typing quickly saves once',
    'forgets-the-last': 'Hiding the page saves what still waits',
    'fails-silently': 'A storage that refuses does not stop the puzzle, and the page says so',
    'one-tab': 'An answer from another tab appears',
  }
  for (const [file, name] of Object.entries(failing)) {
    await tryCode(page, sample(lesson, `challenge/wrong/${file}.tsx`), '6 of 7 checks pass')
    await expect(checks(page).getByRole('list', { name: 'Results of each check' }).getByRole('listitem').first()).toContainText(name)
  }
  await tryCode(page, sample(lesson, 'challenge/solution/crossword.tsx'), 'All 7 checks pass')
})
