import { readdirSync } from 'node:fs'
import { AxeBuilder } from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'
import { openSections } from './lesson-helpers'
import { editor, preview, replaceCode } from './playground-helpers'
import { check, checks, challenges, compound, openChallenge, sample, solutionOf, tryCode } from './prove-helpers'

const tries = (page: Page) => page.getByText(/So far: \d of 3 tries/)
const wrong = (name: string) => sample(compound, `challenge/wrong/${name}.tsx`)

for (const lesson of challenges) {
  test(`${lesson.id}: the starter fails, the solution passes, and the result is kept`, async ({ page }) => {
    // The checks run twice, and some of them wait in real time.
    test.setTimeout(60_000)
    await openChallenge(page, lesson)
    await check(page, /^[0-3] of 7 checks pass/)
    await tryCode(page, solutionOf(lesson), 'All 7 checks pass')
    await expect(checks(page).getByRole('status')).toContainText('You built it yourself')
    await expect(page.getByRole('region', { name: 'Solution', exact: true })).toBeVisible()
    await page.reload()
    await expect(page.getByText('You solved this challenge')).toBeVisible()
    await expect((await openSections(page)).getByRole('link', { name: /Mastery challenge ?, completed/ })).toBeVisible()
    await page.goto('/challenges')
    const title = lesson.challenge.title
    await expect(page.getByRole('listitem').filter({ has: page.getByRole('heading', { name: title }) })).toContainText('Solved')
  })
}

test('a mistake is found by what the code does, and explained', async ({ page }) => {
  await openChallenge(page, compound)
  await tryCode(page, wrong('many-open'), '6 of 7 checks pass')
  const first = checks(page).getByRole('listitem').first()
  await expect(first).toContainText('Opening one item closes the other')
  await expect(first).toContainText('Opening “Returns” should close “Delivery”.')
  await replaceCode(page, wrong('no-aria'))
  await expect(checks(page).getByRole('status')).toContainText('before your latest changes')
})

test('the checks do not see the preview, even when it shows the same words', async ({ page }) => {
  await openChallenge(page, compound)
  await replaceCode(page, solutionOf(compound))
  await page.getByRole('tab', { name: 'app.tsx' }).click()
  await replaceCode(page, "export function App() { return <><button>Delivery</button><button>Returns</button><p>Two days</p></> }")
  await expect(preview(page).getByText('Two days')).toBeVisible()
  await check(page, 'All 7 checks pass')
})

test('code that cannot run is explained and is not a try', async ({ page }) => {
  test.slow()
  await openChallenge(page, compound)
  await expect(tries(page)).toContainText('0 of 3 tries')
  await check(page, 'checks pass') // the starter code
  const alert = checks(page).getByRole('alert')

  await replaceCode(page, 'export function Accordion( {')
  await page.getByRole('button', { name: 'Check my code' }).click()
  await expect(alert).toContainText('Your code could not be checked')
  await alert.getByRole('button', { name: /Go to accordion\.tsx, line 1/ }).click()
  await expect(editor(page)).toBeFocused()

  await replaceCode(page, 'throw new Error("Not today")\nexport function Accordion() { return null }')
  await page.getByRole('button', { name: 'Check my code' }).click()
  await expect(alert).toContainText('Not today', { timeout: 20_000 })
  await expect(tries(page)).toContainText('0 of 3 tries')

  await tryCode(page, wrong('never-closes'), '6 of 7')
  await expect(tries(page)).toContainText('1 of 3 tries')
  await check(page, '6 of 7') // the same code again
  await expect(tries(page)).toContainText('1 of 3 tries')
})

test('an error thrown by a component is told apart from a wrong result', async ({ page }) => {
  await openChallenge(page, compound)
  await tryCode(page, solutionOf(compound).replace('export function Header(', 'export function Header(_: unknown): never { throw new Error("Header is broken") }\nfunction OldHeader('), 'checks pass')
  await expect(checks(page).getByRole('listitem').first()).toContainText('Your code threw an error: Header is broken')
})

test('an endless loop inside a component fails its check and the app keeps working', async ({ page }) => {
  test.slow()
  await openChallenge(page, compound)
  await tryCode(page, solutionOf(compound).replace('export function Header(', 'export function Header(_: unknown): never { while (true) {} }\nfunction OldHeader('), 'checks pass')
  await expect(checks(page).getByRole('listitem').first()).toContainText('A loop ran for too long')
  await tryCode(page, solutionOf(compound), 'All 7 checks pass')
})

test('hints open one at a time, and the solution only after three failed tries and every hint', async ({ page }) => {
  test.slow()
  await openChallenge(page, compound)
  const help = page.getByRole('region', { name: 'Hints' })
  const showSolution = page.getByRole('button', { name: 'Show the solution' })
  await expect(page.getByRole('region', { name: 'Solution', exact: true }).getByText('two contexts')).toBeHidden()

  await help.getByRole('button', { name: 'Show a hint' }).click()
  await expect(help.getByRole('listitem')).toHaveCount(1)
  await page.reload()
  await expect(help.getByRole('listitem')).toHaveCount(1)
  for (let i = 2; i <= 4; i++) await help.getByRole('button', { name: 'Show the next hint' }).click()
  await expect(help.getByRole('button')).toHaveCount(0)
  await expect(showSolution).toHaveCount(0)

  await expect(page.getByRole('button', { name: 'Check my code' })).toBeEnabled({ timeout: 15_000 })
  for (const name of ['never-closes', 'many-open', 'no-aria']) await tryCode(page, wrong(name), '6 of 7')
  await showSolution.click()
  await page.getByRole('dialog').getByRole('button', { name: 'Keep trying' }).click()
  await expect(page.getByRole('heading', { name: 'Our solution' })).toHaveCount(0)
  await showSolution.click()
  await page.getByRole('dialog').getByRole('button', { name: 'Show the solution' }).click()
  await expect(page.getByRole('heading', { name: 'Our solution' })).toBeInViewport()

  await tryCode(page, solutionOf(compound), 'All 7 checks pass')
  await expect(checks(page).getByRole('status')).toContainText('start again from the beginning on another day')
  await page.goto('/challenges')
  await expect(page.getByRole('listitem').filter({ hasText: 'Rebuild the accordion' })).toContainText('Solved with help')
})

test('starting again on a later day counts as your own work', async ({ page }) => {
  test.slow()
  await page.clock.install({ time: new Date('2026-12-14T10:00:00') })
  await openChallenge(page, compound)
  const help = page.getByRole('region', { name: 'Hints' })
  for (let i = 1; i <= 4; i++) await help.getByRole('button').click()
  for (const name of ['never-closes', 'many-open', 'no-aria']) await tryCode(page, wrong(name), '6 of 7')
  await page.getByRole('button', { name: 'Show the solution' }).click()
  await page.getByRole('dialog').getByRole('button', { name: 'Show the solution' }).click()
  await expect(page.getByRole('heading', { name: 'Our solution' })).toBeVisible()

  await page.clock.setSystemTime(new Date('2026-12-15T10:00:00'))
  await page.reload()
  await page.getByRole('button', { name: 'Reset' }).click()
  await page.getByRole('dialog').getByRole('button', { name: 'Reset' }).click()
  await tryCode(page, solutionOf(compound), 'All 7 checks pass')
  await expect(checks(page).getByRole('status')).toContainText('You built it yourself')
})

test('console output can be read beside the checks', async ({ page }) => {
  await openChallenge(page, compound)
  await replaceCode(page, `console.log("from my code")\n${solutionOf(compound)}`)
  await page.getByRole('tab', { name: /^Console/ }).click()
  await expect(page.getByRole('log', { name: 'Console' })).toContainText('from my code')
  await check(page, 'All 7 checks pass')
})

for (const theme of ['dark', 'light']) {
  test(`results, questions and the solution are accessible in ${theme}`, async ({ page }) => {
    test.slow()
    await page.addInitScript((t) => { try { localStorage.setItem('pl-theme', t) } catch { /* the sandbox */ } }, theme)
    const audit = async (what: string) => {
      const { violations } = await new AxeBuilder({ page }).exclude('.cm-scroller').analyze()
      expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(' ')}`), what).toEqual([])
    }
    await openChallenge(page, compound)
    await tryCode(page, wrong('never-closes'), '6 of 7')
    await audit('a failed check')
    await tryCode(page, solutionOf(compound), 'All 7')
    await audit('a solved challenge')
    await page.goto('/patterns/compound-components/assessment')
    await page.getByRole('button', { name: 'Start the assessment' }).click()
    for (const [i, question] of compound.assessment.entries()) {
      await audit(`question ${i + 1}`)
      await page.getByRole('radio').first().check({ force: true })
      await page.getByRole('button', { name: 'Check answer' }).click()
      await audit(`question ${i + 1} (${question.kind}) answered`)
      await page.getByRole('button', { name: /Next question|See your result/ }).click()
    }
    await audit('the result')
  })
}

test('checking gives the keyboard focus back', async ({ page }) => {
  const typing = challenges.find((l) => l.id === 'render-props')! // its checks type into a text box
  await openChallenge(page, typing)
  await replaceCode(page, solutionOf(typing))
  const button = page.getByRole('button', { name: 'Check my code' })
  await button.focus()
  await page.keyboard.press('Enter')
  await expect(checks(page).getByRole('status')).toContainText('All 7 checks pass', { timeout: 20_000 })
  await expect(button).toBeFocused()
})

// Our unit tests run these in a simulated browser. Real browsers have their own rules, about focus for example.
for (const lesson of challenges) {
  test(`${lesson.id}: typical wrong solutions also fail in a real browser`, async ({ page }) => {
    test.setTimeout(120_000)
    await openChallenge(page, lesson)
    for (const file of readdirSync(`src/content/lessons/${lesson.id}/samples/challenge/wrong`)) await tryCode(page, sample(lesson, `challenge/wrong/${file}`), /^[0-6] of 7 checks pass$/)
  })
}

test('code that hangs while it is checked is explained, is not a try, and the learner can go on', async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium', 'Other browsers run the sandbox in the page’s own process, so a hang freezes the tab.')
  test.setTimeout(120_000)
  await openChallenge(page, compound)
  // eval hides the loop from the loop guard. The preview is fine until somebody clicks, and the checks do.
  await replaceCode(page, solutionOf(compound).replace(/onClick=\{\w+\}/, "onClick={() => eval('while (true) {}')}"))
  await page.getByRole('button', { name: 'Check my code' }).click()
  await expect(checks(page).getByRole('alert')).toContainText('Your code stopped responding', { timeout: 40_000 })
  await expect(tries(page)).toContainText('0 of 3 tries')
  // The preview shares the stuck process, so the learner may have to reload. Their code must still be there.
  await page.reload()
  await expect(page.getByRole('button', { name: 'Check my code' })).toBeEnabled({ timeout: 30_000 })
  await expect(editor(page)).toContainText('while (true)')
  await replaceCode(page, solutionOf(compound))
  await page.getByRole('button', { name: 'Run', exact: true }).click()
  await check(page, 'All 7 checks pass')
})
