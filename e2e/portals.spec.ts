import { expect, test, type Page } from '@playwright/test'
import { openPlayground, preview, replaceCode } from './playground-helpers'
import { checks, lessons, openChallenge, sample, tryCode } from './prove-helpers'

// What a box cuts off, where Tab goes, and which presses a page hears, only a browser can show.

const lesson = lessons.find((l) => l.id === 'portals')!

async function previewFrame(page: Page) {
  return (await page.locator('iframe[title="Preview of your code"]').elementHandle().then((element) => element!.contentFrame()))!
}

/** Opens a file of the playground, replaces what is in it, and waits until the preview runs it: its first button gets `data-run`. */
async function replaceFile(page: Page, file: string, code: string, run: string) {
  await page.getByRole('tab', { name: file }).click()
  await replaceCode(page, code.replace('<button ', `<button data-run="${run}" `))
  await expect(preview(page).locator(`[data-run="${run}"]`).first()).toBeAttached()
}

/** Whether the middle of the last item of the open menu can be clicked, or is cut off. */
async function lastItemShown(page: Page) {
  const frame = await previewFrame(page)
  return frame.evaluate(() => {
    const item = [...document.querySelectorAll('button')].find((button) => button.textContent === 'Block the room')!
    const box = item.getBoundingClientRect()
    return document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2) === item
  })
}

async function openLastMenu(page: Page) {
  const app = preview(page)
  const panel = app.getByRole('region', { name: 'Today’s rooms' })
  await panel.evaluate((element) => { element.scrollTop = element.scrollHeight })
  await app.getByRole('button', { name: 'More for room 112' }).click()
  await expect(app.getByRole('button', { name: 'Block the room' })).toBeAttached()
}

test('in the row, the panel cuts off the last menu, also with z-index; in the body it is whole', async ({ page }) => {
  await openPlayground(page, 'portals')
  await openLastMenu(page)
  expect(await lastItemShown(page)).toBe(true)
  await replaceFile(page, 'room-menu.tsx', sample(lesson, 'menu-1.tsx'), 'in the row')
  await openLastMenu(page)
  expect(await lastItemShown(page)).toBe(false)
})

test('position: fixed escapes a box that cuts off, until the box has a transform, which then places and cuts it off', async ({ page }) => {
  await openPlayground(page, 'portals')
  await replaceCode(page, `export function HousekeepingScreen() {
  return (
    <>
      <section data-box="plain" style={{ height: 40, overflow: 'auto', marginTop: 100 }}>
        <p data-fixed="plain" style={{ position: 'fixed', top: 0, left: 0, height: 80, margin: 0 }}>Fixed, plain</p>
      </section>
      <section data-box="moved" style={{ height: 40, overflow: 'auto', marginTop: 100, transform: 'translateX(0)' }}>
        <p data-fixed="moved" style={{ position: 'fixed', top: 0, left: 300, height: 80, margin: 0 }}>Fixed, transformed</p>
      </section>
    </>
  )
}`)
  await expect(preview(page).getByText('Fixed, transformed')).toBeAttached()
  const frame = await previewFrame(page)
  const place = (name: string) => frame.evaluate((name) => {
    const box = document.querySelector(`[data-box="${name}"]`)!.getBoundingClientRect()
    const fixed = document.querySelector(`[data-fixed="${name}"]`) as HTMLElement
    const own = fixed.getBoundingClientRect()
    const shown = (y: number) => fixed.contains(document.elementFromPoint(own.left + 5, y))
    return { atTheTop: own.top === 0, placedByBox: Math.abs(own.top - box.top) < 1, outsideTheBox: own.bottom <= box.top, shownAtItsTop: shown(own.top + 10), shownBelowTheBox: shown(box.bottom + 10) }
  }, name)
  // Plain: placed by the window, above the box and whole.
  expect(await place('plain')).toEqual({ atTheTop: true, placedByBox: false, outsideTheBox: true, shownAtItsTop: true, shownBelowTheBox: false })
  // Transformed: placed by the box, and what reaches below the box is cut off.
  expect(await place('moved')).toEqual({ atTheTop: false, placedByBox: true, outsideTheBox: false, shownAtItsTop: true, shownBelowTheBox: false })
})

test('Tab from More goes to the next row, not into the menu at the end of the body', async ({ page }) => {
  await openPlayground(page, 'portals')
  const app = preview(page)
  await app.getByRole('button', { name: 'More for room 101' }).click()
  await expect(app.getByRole('button', { name: 'Mark clean' })).toBeVisible()
  await page.keyboard.press('Tab')
  await expect(app.getByRole('button', { name: 'Room 102', exact: true })).toBeFocused()
})

test('the menu in the body marks a room clean without opening it, and a press outside closes it', async ({ page }) => {
  await openPlayground(page, 'portals')
  const app = preview(page)
  await app.getByRole('button', { name: 'More for room 101' }).click()
  await app.getByRole('button', { name: 'Mark clean' }).click()
  await expect(app.getByRole('status')).toHaveText('Room 101: clean, by Ana')
  await app.getByRole('button', { name: 'More for room 102' }).click()
  await app.getByRole('status').click()
  await expect(app.getByRole('button', { name: 'Mark clean' })).toHaveCount(0)
})

test('a check that asks the box closes the menu before Mark clean; without stopPropagation, Mark clean opens the room', async ({ page }) => {
  await openPlayground(page, 'portals')
  const app = preview(page)
  await replaceFile(page, 'room-menu.tsx', sample(lesson, 'menu-2.tsx'), 'asks the box')
  await app.getByRole('button', { name: 'More for room 101' }).click()
  await app.getByRole('button', { name: 'Mark clean' }).click()
  await expect(app.getByRole('button', { name: 'Mark clean' })).toHaveCount(0)
  await expect(app.getByRole('status')).toHaveText('')
  await replaceFile(page, 'room-menu.tsx', sample(lesson, 'menu-3.tsx'), 'no stop')
  await app.getByRole('button', { name: 'More for room 101' }).click()
  await app.getByRole('button', { name: 'Mark clean' }).click()
  await expect(app.getByRole('status')).toHaveText('Room 101 is open')
  await expect(app.getByRole('button', { name: 'Room 101', exact: true }).locator('..')).toContainText('Clean')
})

test('the top layer: a popover and a modal dialog in a box that cuts off are whole, and Escape closes the popover', async ({ page }) => {
  await openPlayground(page, 'portals')
  const notes = sample(lesson, 'top-layer.tsx').replace("import { useId } from 'react'\n", '')
  await replaceCode(page, `import { useId, useRef } from 'react'
${notes}
export function HousekeepingScreen() {
  const dialog = useRef<HTMLDialogElement>(null)
  return (
    <section style={{ height: 40, overflow: 'hidden', position: 'relative' }}>
      <RoomNotes room="104" notes="Extra towels" />
      <button onClick={() => dialog.current?.showModal()}>Ask</button>
      <dialog ref={dialog}><button>Block room 104</button></dialog>
    </section>
  )
}`)
  const app = preview(page)
  await expect(app.getByRole('button', { name: 'Ask' })).toBeVisible()
  const frame = await previewFrame(page)
  const whole = (text: string) => frame.evaluate((text) => {
    const element = [...document.querySelectorAll('div, button')].find((e) => e.textContent === text) as HTMLElement
    const box = element.getBoundingClientRect()
    return box.top >= 40 && element.contains(document.elementFromPoint(box.left + 4, box.top + box.height / 2))
  }, text)
  await app.getByRole('button', { name: 'Notes for room 104' }).click()
  await expect(app.getByText('Extra towels')).toBeVisible()
  expect(await whole('Extra towels')).toBe(true)
  await page.keyboard.press('Escape')
  await expect(app.getByText('Extra towels')).toBeHidden()
  await app.getByRole('button', { name: 'Ask' }).click()
  await expect(app.getByRole('button', { name: 'Block room 104' })).toBeVisible()
  expect(await whole('Block room 104')).toBe(true)
})

test('in the real sandbox, each wrong menu fails its own check, and the solution passes', async ({ page }) => {
  test.setTimeout(150_000)
  await openChallenge(page, lesson)
  const failing = {
    'in-the-panel': 'The menu is not inside the panel that scrolls',
    'opens-the-room': 'Choosing does what it says, and does not open the room',
    'closes-before-the-click': 'A whole click on an item works, and a press outside closes the menu',
    'focus-stays-on-more': 'Opening the menu puts the focus on its first item',
    'two-menus-open': 'Opening the menu of another room closes the first',
  }
  for (const [file, name] of Object.entries(failing)) {
    await tryCode(page, sample(lesson, `challenge/wrong/${file}.tsx`), '6 of 7 checks pass')
    await expect(checks(page).getByRole('list', { name: 'Results of each check' }).getByRole('listitem').first()).toContainText(name)
  }
  await tryCode(page, sample(lesson, 'challenge/solution/room-menu.tsx'), 'All 7 checks pass')
})
