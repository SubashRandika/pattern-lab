import { expect, test, type Page } from '@playwright/test'
import { openPlayground, preview, replaceCode } from './playground-helpers'
import { checks, lessons, openChallenge, sample, tryCode } from './prove-helpers'

// Where buttons land after a click, and what the browser does with a hidden required field, only a browser can show.

const lesson = lessons.find((l) => l.id === 'multi-step-forms')!

/** A sample of the lesson, as the playground's entry. */
const asEntry = (file: string, name: string) => sample(lesson, file).replace(`export function ${name}(`, 'export function AdoptionPage(')

async function heading(page: Page) {
  return preview(page).getByRole('heading').textContent()
}

test('a double click on Next goes back again when Back takes its place, and not when Back is above the heading', async ({ page }) => {
  await openPlayground(page, 'multi-step-forms')
  for (const [file, after] of [['mistake-back-wrong.tsx', 'Step 1'], ['mistake-back-right.tsx', 'Step 2']] as const) {
    await replaceCode(page, asEntry(file, 'TwoSteps').replace('Step {step}', `Step {step} of ${file}`))
    const app = preview(page)
    await expect(app.getByRole('heading')).toHaveText(`Step 1 of ${file}`)
    await app.getByRole('button', { name: 'Next' }).dblclick()
    await page.waitForTimeout(300)
    expect(await heading(page)).toBe(`${after} of ${file}`)
  }
})

test('a required field in a hidden step stops Send, and only the console says why', async ({ page }) => {
  const messages: string[] = []
  page.on('console', (m) => messages.push(m.text()))
  await openPlayground(page, 'multi-step-forms')
  await replaceCode(page, `import { useState } from 'react'
export function AdoptionPage() {
  const [sent, setSent] = useState(false)
  return (
    <form onSubmit={(e) => { e.preventDefault(); setSent(true) }}>
      <div hidden><label>Height of the fence in cm <input name="fence" type="number" required /></label></div>
      <button>Send the hidden form</button>
      <p>{sent ? 'Sent' : 'Not sent'}</p>
    </form>
  )
}`)
  const app = preview(page)
  await app.getByRole('button', { name: 'Send the hidden form' }).click()
  await page.waitForTimeout(500)
  await expect(app.getByText('Not sent')).toBeVisible()
  expect(messages.some((m) => m.includes("An invalid form control with name='fence' is not focusable"))).toBe(true)
})

test('the playground sends only what applies, and the focus follows the steps', async ({ page }) => {
  await openPlayground(page, 'multi-step-forms')
  const app = preview(page)
  await app.getByLabel('Your name').fill('Ana')
  await app.getByLabel('Email').fill('ana@example.com')
  await app.getByLabel('Email').press('Enter')
  await expect(app.getByRole('heading', { name: 'Your home' })).toBeFocused()
  await app.getByLabel('A house').check()
  await app.getByLabel('It has a garden').check()
  await app.getByLabel('Height of the fence in cm').fill('120')
  await app.getByLabel('A flat').check()
  await app.getByRole('button', { name: 'Next' }).click()
  await expect(app.getByRole('heading', { name: 'Check and send' })).toBeFocused()
  await app.getByRole('button', { name: 'Send' }).click()
  const received = app.getByLabel('What the rescue received')
  await expect(received).toContainText('"home": "flat"')
  await expect(received).not.toContainText('fence')
})

test('in the real sandbox, each wrong form fails its own check, and the solution passes', async ({ page }) => {
  test.setTimeout(150_000)
  await openChallenge(page, lesson)
  const failing = {
    'fence-for-any-house': 'The fence is asked only for a house with a garden',
    'step-as-number': 'After a change from the check, Next goes back to the check, also when a step has gone',
    'no-submit-button': 'Enter in a field goes to the next step',
    'focus-stays': 'The focus goes to the heading of each new step',
    'sends-everything': 'Only what applies is sent',
  }
  for (const [file, name] of Object.entries(failing)) {
    await tryCode(page, sample(lesson, `challenge/wrong/${file}.tsx`), '6 of 7 checks pass')
    await expect(checks(page).getByRole('list', { name: 'Results of each check' }).getByRole('listitem').first()).toContainText(name)
  }
  await tryCode(page, sample(lesson, 'challenge/solution/adoption-form.tsx'), 'All 7 checks pass')
})
