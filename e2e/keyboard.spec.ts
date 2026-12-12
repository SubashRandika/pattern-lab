import { expect, test, type Locator, type Page } from '@playwright/test'
import { topics } from '../src/content/topics'
import { editor, preview } from './playground-helpers'
import { levelIn } from './progress-helpers'
import { challenges, checks, solutionOf } from './prove-helpers'

/** The overview offers this one to a new learner. */
const lesson = challenges[0]!

/** Presses Tab until the element has the focus, as a keyboard user would. */
async function tabTo(page: Page, target: Locator, key = 'Tab') {
  await expect(target).toBeVisible()
  for (let i = 0; i < 80; i++) {
    if (await target.evaluate((element) => element === document.activeElement)) return
    await page.keyboard.press(key)
  }
  throw new Error(`Tab never reached ${target}`)
}
const press = async (page: Page, target: Locator) => {
  await tabTo(page, target)
  await page.keyboard.press('Enter')
}
const plain = (text: string) => text.replaceAll('`', '').replaceAll('**', '')

// Nothing here uses the mouse, or moves the focus in a way that a learner could not.
test('a whole lesson can be learned and mastered with the keyboard alone', async ({ page }) => {
  test.setTimeout(180_000)
  await page.goto('/')
  await press(page, page.getByRole('link', { name: 'Open the lesson' }))
  await press(page, page.getByRole('link', { name: 'Start the lesson' }))
  const next = page.getByRole('link', { name: 'Next section' })
  const read = async (title: string) => {
    await expect(page).toHaveTitle(new RegExp(title))
    await press(page, page.getByRole('button', { name: 'I understand this' }))
    await expect(page.getByText('Section completed')).toBeVisible()
    await press(page, next)
  }
  await read('Discover the problem')
  await read('Understand the concept')

  await expect(page).toHaveTitle(/Visualize/)
  await tabTo(page, page.getByRole('button', { name: 'Next step' }))
  for (let i = 1; i < lesson.scene!.steps.length; i++) await page.keyboard.press('Enter')
  await expect(page.getByText(`Step ${lesson.scene!.steps.length} of`)).toBeVisible()
  await press(page, next)
  await read('Explore the implementation')

  await expect(page).toHaveTitle(/Code Playground/)
  await expect(page.getByText('Up to date')).toBeVisible({ timeout: 15_000 })
  await tabTo(page, editor(page))
  await page.keyboard.press('ControlOrMeta+A')
  await page.keyboard.insertText(`export function ${lesson.playground!.component}() { return <p>By keyboard</p> }`)
  await expect(preview(page).getByText('By keyboard')).toBeVisible({ timeout: 10_000 })
  // Tab leaves the editor instead of being typed into it.
  await press(page, next)
  await read('Real-world applications')
  await read('Common mistakes')

  await press(page, page.getByRole('button', { name: 'Start the assessment' }))
  for (const [i, question] of lesson.assessment.entries()) {
    await expect(page.getByRole('heading', { level: 3, name: plain(question.prompt) })).toBeFocused()
    const radios = page.getByRole('main').getByRole('radio')
    const right = question.kind === 'boolean' ? page.getByRole('radio', { name: question.answer ? 'True' : 'False', exact: true })
      : question.kind === 'spot-bug' ? page.getByRole('radio', { name: new RegExp(`^Line ${question.line}:`) })
      : page.getByRole('radio', { name: plain(question.options.find((o) => o.correct)!.text), exact: true })
    await tabTo(page, radios.first())
    await page.keyboard.press('Space')
    while (!(await right.isChecked())) await page.keyboard.press('ArrowDown')
    await page.keyboard.press('Enter')
    await expect(page.getByRole('main').getByRole('status')).toContainText('Right')
    await press(page, page.getByRole('button', { name: i === lesson.assessment.length - 1 ? 'See your result' : 'Next question' }))
  }
  await expect(page.getByText('Your level in this lesson: Proficient')).toBeVisible()
  await press(page, next)

  const check = page.getByRole('button', { name: 'Check my code' })
  await expect(check).toBeEnabled({ timeout: 15_000 })
  await tabTo(page, editor(page))
  await page.keyboard.press('ControlOrMeta+A')
  await page.keyboard.insertText(solutionOf(lesson))
  await tabTo(page, check, 'Shift+Tab')
  await page.keyboard.press('Enter')
  await expect(checks(page).getByRole('status')).toContainText('All 7 checks pass', { timeout: 30_000 })
  await expect(check).toBeFocused()

  await page.keyboard.press('ControlOrMeta+Home')
  await tabTo(page, page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Mastery Tracker' }), 'Shift+Tab')
  await page.keyboard.press('Enter')
  await expect(levelIn(page, topics.find((t) => t.id === lesson.id)!.title)).toHaveText('Mastered')
})

test('arrow keys move between files, and between the checks and the console', async ({ page }) => {
  await page.goto('/patterns/state-reducer/challenge')
  await expect(page.getByRole('button', { name: 'Check my code' })).toBeEnabled({ timeout: 15_000 })
  const files = page.getByRole('tablist', { name: 'Files' }).getByRole('tab')
  await files.and(page.locator('[aria-selected=true]')).focus()
  await page.keyboard.press('Home')
  await expect(files.first()).toBeFocused()
  await expect(files.first()).toHaveAttribute('aria-selected', 'true')
  await page.keyboard.press('ArrowLeft')
  await expect(files.last()).toBeFocused()
  await expect(editor(page)).toHaveAccessibleName(`Code editor: ${await files.last().textContent()}`)

  const results = page.getByRole('tablist', { name: 'Results' })
  await results.getByRole('tab', { name: 'Checks' }).focus()
  await page.keyboard.press('ArrowRight')
  await expect(results.getByRole('tab', { name: 'Console' })).toBeFocused()
  await expect(page.getByRole('log', { name: 'Console' })).toBeVisible()
})
