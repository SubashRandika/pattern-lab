import { expect, test } from '@playwright/test'
import { openPlayground, preview } from './playground-helpers'
import { checks, lessons, openChallenge, sample, tryCode } from './prove-helpers'

// jsdom has no showModal, and our unit tests give it a stand-in. What the lesson Keyboard and Focus says the browser does is checked here, in Edge.

const lesson = lessons.find((l) => l.id === 'keyboard-and-focus')!

test('the board’s dialog takes the focus, keeps the page behind out of reach, and gives the focus back', async ({ page }) => {
  await openPlayground(page, 'keyboard-and-focus')
  const board = preview(page)
  const frame = (await page.locator('iframe[title="Preview of your code"]').elementHandle().then((element) => element!.contentFrame()))!

  await board.getByRole('button', { name: 'Add a card' }).click()
  await expect(board.getByRole('dialog', { name: 'Add a card' })).toBeVisible()
  await expect(board.getByLabel('Title')).toBeFocused()

  // The page behind cannot take the focus, and is hidden from the mouse.
  const behind = await frame.evaluate(() => {
    const onlyMine = [...document.querySelectorAll('button')].find((button) => button.textContent === 'Only mine')!
    onlyMine.focus()
    const box = onlyMine.getBoundingClientRect()
    return { focused: document.activeElement?.getAttribute('name'), under: document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2) === onlyMine }
  })
  expect(behind).toEqual({ focused: 'title', under: false })

  await page.keyboard.press('Escape')
  await expect(board.getByRole('dialog')).toHaveCount(0)
  await expect(board.getByRole('button', { name: 'Add a card' })).toBeFocused()

  await page.keyboard.press('Enter')
  await board.getByRole('button', { name: 'Cancel' }).click()
  await expect(board.getByRole('button', { name: 'Add a card' })).toBeFocused()

  await page.keyboard.press('Enter')
  await page.keyboard.type('Book the venue')
  await page.keyboard.press('Enter')
  await expect(board.getByRole('article', { name: 'Book the venue' })).toBeFocused()

  await board.getByRole('article', { name: 'Write the release notes' }).getByRole('button', { name: 'Delete' }).click()
  await expect(board.getByRole('article', { name: 'Fix the login page' })).toBeFocused()
})

test('the focus is drawn for the keyboard, and :focus-visible is not matched after a click', async ({ page }) => {
  await openPlayground(page, 'keyboard-and-focus')
  const board = preview(page)
  const outline = (name: string) => board.getByRole('button', { name }).evaluate((button) => ({ visible: button.matches(':focus-visible'), style: getComputedStyle(button).outlineStyle }))

  await board.getByRole('button', { name: 'Only mine' }).click()
  expect((await outline('Only mine')).visible).toBe(false)
  await page.keyboard.press('ArrowRight')
  await expect(board.getByRole('button', { name: 'Hide Done' })).toBeFocused()
  const drawn = await outline('Hide Done')
  expect(drawn.visible).toBe(true)
  expect(drawn.style).not.toBe('none')
})

test('nothing inside an inert part can take the focus', async ({ page }) => {
  await page.setContent('<button id="before">Before</button><div inert><button id="inside">Inside</button></div><button id="after">After</button>')
  await page.locator('#before').focus()
  await page.evaluate(() => document.getElementById('inside')!.focus())
  await expect(page.locator('#before')).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(page.locator('#after')).toBeFocused()
})

test('in the real sandbox, each wrong solution fails its own check, and the solution passes', async ({ page }) => {
  test.setTimeout(120_000)
  await openChallenge(page, lesson)
  const failing = {
    'tab-stops': 'The toolbar is one stop of the Tab key',
    'close-button-first': '“Add a card” opens a dialog, with the focus in its Title field',
    'div-dialog': 'Escape and Cancel give the focus back to “Add a card”',
    'loses-focus-on-delete': 'Deleting a card moves the focus to the next card, or to the column’s heading',
    'hand-written-ids': 'Labels and descriptions are linked with ids from useId',
  }
  for (const [file, name] of Object.entries(failing)) {
    await tryCode(page, sample(lesson, `challenge/wrong/${file}.tsx`), '6 of 7 checks pass')
    await expect(checks(page).getByRole('list', { name: 'Results of each check' }).getByRole('listitem').first()).toContainText(name)
  }
  await tryCode(page, sample(lesson, 'challenge/solution/board.tsx'), 'All 7 checks pass')
})
