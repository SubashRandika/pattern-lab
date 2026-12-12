import { expect, test } from '@playwright/test'
import { openSections } from './lesson-helpers'
import { answer, compound, lessons, takeAssessment } from './prove-helpers'

const url = '/patterns/compound-components/assessment'

for (const lesson of lessons) {
  test(`${lesson.id}: every question can be answered, and a full score passes`, async ({ page }) => {
    await page.goto(`/patterns/${lesson.id}/assessment`)
    await page.getByRole('button', { name: 'Start the assessment' }).click()
    await takeAssessment(page, lesson)
    await expect(page.getByRole('heading', { name: `${lesson.assessment.length} of ${lesson.assessment.length} right` })).toBeFocused()
    await expect(page.getByText('Passed', { exact: true })).toBeVisible()
    await expect((await openSections(page)).getByRole('link', { name: /Knowledge assessment ?, completed/ })).toBeVisible()
  })
}

test('a wrong answer is explained without giving the right one, and cannot be changed', async ({ page }) => {
  await page.goto(url)
  await page.getByRole('button', { name: 'Start the assessment' }).click()
  const [first] = compound.assessment
  if (first?.kind !== 'identify') throw new Error('This test expects the first question to have options')
  await answer(page, first, false)
  const status = page.getByRole('main').getByRole('status')
  await expect(status).toContainText(first.options.find((o) => !o.correct)!.because)
  await expect(status).not.toContainText(first.options.find((o) => o.correct)!.because)
  for (const radio of await page.getByRole('radio').all()) await expect(radio).toBeDisabled()
})

test('a score under 80% does not pass, says what to look at again, and can be improved', async ({ page }) => {
  await page.goto(url)
  await page.getByRole('button', { name: 'Start the assessment' }).click()
  await takeAssessment(page, compound, ['fit', 'silent'])
  await expect(page.getByRole('heading', { name: '6 of 8 right' })).toBeVisible()
  await expect(page.getByText('Not passed yet')).toBeVisible()
  await expect(page.getByRole('listitem').filter({ hasText: 'Goal: Spot a component that has outgrown its props' })).toBeVisible()
  await page.reload()
  await expect(page.getByText('Your best score: 75%')).toBeVisible()
  await page.getByRole('button', { name: 'Take it again' }).click()
  await takeAssessment(page, compound)
  await page.reload()
  await expect(page.getByText('Your best score: 100%')).toBeVisible()
})

test('a reload keeps the answers given so far', async ({ page }) => {
  await page.goto(url)
  await page.getByRole('button', { name: 'Start the assessment' }).click()
  await answer(page, compound.assessment[0]!)
  await page.getByRole('button', { name: 'Next question' }).click()
  const options = () => page.getByRole('radio').evaluateAll((all) => all.map((radio) => radio.closest('label')!.textContent))
  const before = await options()
  await page.reload()
  await page.getByRole('button', { name: 'Continue at question 2' }).click()
  expect(await options()).toEqual(before)
  await expect(page.getByText('Question 2 of 8')).toBeVisible()
})

test('the whole assessment works by keyboard', async ({ page }) => {
  await page.goto(url)
  await page.getByRole('button', { name: 'Start the assessment' }).press('Enter')
  const prompt = page.getByRole('heading', { level: 3 })
  await expect(prompt).toBeFocused()
  await page.keyboard.press('Tab')
  await page.keyboard.press('Space')
  await page.keyboard.press('ArrowDown')
  await page.keyboard.press('Enter')
  await expect(page.getByRole('main').getByRole('status')).toContainText(/Right|Not quite/)
  await page.getByRole('button', { name: 'Next question' }).press('Enter')
  await expect(page.getByText('Question 2 of 8')).toBeVisible()
  await expect(prompt).toBeFocused()
})
