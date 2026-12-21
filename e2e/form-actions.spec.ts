import { expect, test } from '@playwright/test'
import { openPlayground, preview } from './playground-helpers'
import { checks, lessons, openChallenge, sample, tryCode } from './prove-helpers'

// What a form shows after React has reset it comes from the browser, and jsdom has rules of its own. The lesson Form Actions is checked here, in Edge.

const lesson = lessons.find((l) => l.id === 'form-actions')!

test('a draft stays, a sent proposal goes, and the level always agrees with its length', async ({ page }) => {
  await openPlayground(page, 'form-actions')
  const form = preview(page)
  const status = form.getByRole('status')

  await form.getByLabel('Title').fill('Hooks in depth')
  await form.getByLabel('Advanced').check()
  await form.getByRole('button', { name: 'Save draft' }).click()
  await expect(form.getByRole('button', { name: 'Saving…' })).toBeVisible()
  await expect(form.getByRole('button', { name: 'Submit the proposal' })).toHaveAttribute('aria-disabled', 'true')
  await expect(status).toHaveText('Your draft is saved.')
  await expect(form.getByLabel('Title')).toHaveValue('Hooks in depth')

  await form.getByRole('button', { name: 'Submit the proposal' }).click()
  await expect(form.getByRole('button', { name: 'Sending…' })).toBeFocused()
  await expect(status).toHaveText('“Hooks in depth” is in. You will hear from us in March.')
  await expect(form.getByLabel('Title')).toHaveValue('')
  await expect(form.getByLabel('Advanced')).toBeChecked()
  await expect(form.getByText('Advanced talks last 45 minutes.')).toBeVisible()

  // Choosing again after the reset works, and Start again leaves the choice.
  await form.getByLabel('Beginner').check()
  await form.getByLabel('Title').fill('Effects')
  await form.getByRole('button', { name: 'Start again' }).click()
  await expect(form.getByLabel('Title')).toHaveValue('')
  await expect(form.getByLabel('Beginner')).toBeChecked()
  await expect(form.getByText('Beginner talks last 20 minutes.')).toBeVisible()
})

test('in the real sandbox, each wrong form fails its own check, and the solution passes', async ({ page }) => {
  test.setTimeout(120_000)
  await openChallenge(page, lesson)
  const failing = {
    'sends-twice': 'A second click does not send the proposal again',
    'one-label': 'Save draft says “Saving…”, and sends nothing',
    'draft-disappears': 'A saved draft stays in the form',
    'reset-outside': 'Start again empties the text, with no error in the console',
    'level-in-state': 'The level and its length agree after the proposal is sent',
  }
  for (const [file, name] of Object.entries(failing)) {
    await tryCode(page, sample(lesson, `challenge/wrong/${file}.tsx`), '6 of 7 checks pass')
    await expect(checks(page).getByRole('list', { name: 'Results of each check' }).getByRole('listitem').first()).toContainText(name)
  }
  await tryCode(page, sample(lesson, 'challenge/solution/proposal-form.tsx'), 'All 7 checks pass')
})
