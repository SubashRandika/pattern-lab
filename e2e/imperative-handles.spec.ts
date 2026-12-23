import { expect, test, type Page } from '@playwright/test'
import { openPlayground, preview, replaceCode } from './playground-helpers'
import { checks, lessons, openChallenge, sample, tryCode } from './prove-helpers'

// Where the focus really goes, and what is scrolled into view, only a browser can show.

const lesson = lessons.find((l) => l.id === 'imperative-handles')!
const box = (page: Page, n: number) => preview(page).getByRole('textbox', { name: `Digit ${n}` })
const shown = (page: Page) => Promise.all([1, 2, 3, 4].map(async (n) => (await box(page, n).inputValue()) || '_')).then((d) => d.join(''))

/** Replaces the page of the playground, and waits until the preview runs it. */
async function run(page: Page, code: string, marker: string) {
  await replaceCode(page, code.replace('<>', `<div data-run="${marker}">`).replace('</>', '</div>'))
  await expect(preview(page).locator(`[data-run="${marker}"]`)).toBeAttached()
}

test('focus() goes to the first empty box, clear() starts again, and the right code opens the locker', async ({ page }) => {
  await openPlayground(page, 'imperative-handles')
  await box(page, 1).click()
  await page.keyboard.type('40')
  await preview(page).getByRole('button', { name: 'Locker 14' }).click()
  await expect(box(page, 3)).toBeFocused()
  await page.keyboard.type('71')
  await expect(preview(page).getByRole('alert')).toHaveText('Wrong code for locker 14. Try again.')
  await expect(box(page, 1)).toBeFocused()
  expect(await shown(page)).toBe('____')
  await page.keyboard.type('2580')
  await expect(preview(page).getByRole('status')).toHaveText('Locker 14 is open.')
})

test('with an empty list, focus() goes to the first box although two digits are in', async ({ page }) => {
  await openPlayground(page, 'imperative-handles')
  await page.getByRole('tab', { name: 'code-field.tsx' }).click()
  await replaceCode(page, sample(lesson, 'code-field.tsx').replace('[digits])', '[])').replace('<fieldset ', '<fieldset data-run="empty list" '))
  await expect(preview(page).locator('[data-run="empty list"]')).toBeAttached()
  await box(page, 1).click()
  await page.keyboard.type('40')
  await preview(page).getByRole('button', { name: 'Locker 14' }).click()
  await expect(box(page, 1)).toBeFocused()
})

test('boxes emptied by hand are full again, because the digits are state', async ({ page }) => {
  await openPlayground(page, 'imperative-handles')
  await run(page, sample(lesson, 'code-2.tsx'), 'by hand')
  await box(page, 1).click()
  await page.keyboard.type('1234')
  await expect(preview(page).getByRole('alert')).toHaveText('Wrong code. Try again.')
  await expect(box(page, 1)).toBeFocused()
  expect(await shown(page)).toBe('1234')
})

test('a new key empties the boxes and loses the focus, so the next digit goes nowhere', async ({ page }) => {
  await openPlayground(page, 'imperative-handles')
  await run(page, sample(lesson, 'mistake-key-wrong.tsx').replace('OpenLocker', 'LockerPage'), 'new key')
  await box(page, 1).click()
  await page.keyboard.type('1234')
  await expect(preview(page).getByRole('alert')).toHaveText('Wrong code, 1 times')
  await page.keyboard.type('4')
  expect(await shown(page)).toBe('____')
})

test('show() scrolls the wall to a locker', async ({ page }) => {
  await openPlayground(page, 'imperative-handles')
  await run(page, `${sample(lesson, 'locker-wall.tsx')}
export function LockerPage() {
  return <FindLocker lockers={Array.from({ length: 80 }, (_, index) => index + 1)} />
}`, 'wall')
  const app = preview(page)
  await expect(app.getByText('Locker 64', { exact: true })).not.toBeInViewport()
  await app.getByLabel('Your locker').fill('64')
  await app.getByRole('button', { name: 'Show it' }).click()
  await expect(app.getByText('Locker 64', { exact: true })).toBeInViewport()
})

test('in the real sandbox, each wrong handle fails its own check, and the solution passes', async ({ page }) => {
  test.setTimeout(150_000)
  await openChallenge(page, lesson)
  const failing = {
    'clear-leaves-the-focus': 'After clear(), the next key goes into the first box',
    'empty-list': 'focus() goes to the first empty box, also after some digits',
    'empties-the-elements': 'After clear(), a new code is the only one that counts',
    'hands-out-the-group': 'The handle has clear and focus, and nothing else',
    'searches-the-page': 'Two code fields on one page do not disturb each other',
  }
  for (const [file, name] of Object.entries(failing)) {
    await tryCode(page, sample(lesson, `challenge/wrong/${file}.tsx`), '6 of 7 checks pass')
    await expect(checks(page).getByRole('list', { name: 'Results of each check' }).getByRole('listitem').first()).toContainText(name)
  }
  await tryCode(page, sample(lesson, 'challenge/solution/code-field.tsx'), 'All 7 checks pass')
})
