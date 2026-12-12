import { expect, test } from '@playwright/test'
import { topics } from '../src/content/topics'
import { openSections } from './lesson-helpers'
import { openPlayground, preview } from './playground-helpers'
import { importProgress, levelIn, scored } from './progress-helpers'

const url = '/patterns/rules-of-react'
const why = 'Proficient is the highest level here. Mastered has to be proven in a coding challenge, and this lesson has none.'

test('a short lesson says what it has, and why it stops at Proficient', async ({ page }) => {
  await page.goto(url)
  await expect(page.getByText(`A short lesson with 6 sections. ${why}`)).toBeVisible()
  await expect((await openSections(page)).getByRole('link')).toHaveText([/^1\. Discover/, /^2\. Understand/, /^3\. Explore/, /^4\. Code Playground/, /^5\. Common/, /^6\. Knowledge/])
})

test('its sections follow each other, and the last one says where to go next', async ({ page }) => {
  await page.goto(`${url}/concept`)
  await expect(page.getByText('Section 2 of 6')).toBeVisible()
  for (const next of ['implementation', 'playground', 'mistakes', 'assessment']) {
    await page.getByRole('link', { name: 'Next section' }).click()
    await expect(page).toHaveURL(`${url}/${next}`)
  }
  const where = page.getByRole('region', { name: 'Where to go next' })
  await where.getByRole('link', { name: 'State Reducer' }).click()
  await expect(page).toHaveURL('/patterns/state-reducer')
})

test('the tracker offers the levels it has, and the arena only its assessment', async ({ page }) => {
  await importProgress(page, [...['discover', 'concept', 'implementation', 'playground', 'mistakes'].map((section) => ({ daysAgo: 0, lessonId: 'rules-of-react', type: 'section-completed', section })), scored('rules-of-react', 0, 100)])
  await page.goto('/mastery')
  await expect(levelIn(page, 'Rules of React')).toHaveText('Proficient')
  await expect(page.getByRole('list', { name: 'Rules of React levels' }).getByRole('listitem')).toHaveCount(5)
  await expect(page.getByRole('main')).toContainText(`You have shown that you understand this. ${why}`)
  await expect(page.getByRole('main')).toContainText('6 of 6 sections done.')
  await page.goto('/challenges')
  await expect(page.getByRole('region', { name: 'Assessments' }).getByText('Rules of React assessment')).toBeVisible()
  await expect(page.getByRole('region', { name: 'Coding challenges' })).not.toContainText('Rules of React')
})

test('in the playground, Strict Mode shows the broken rule', async ({ page }) => {
  await openPlayground(page, 'rules-of-react')
  await expect(preview(page).getByText('4. Ada')).toBeVisible()
})

for (const { slug, title } of topics) {
  test(`the recap of ${title} fits on one screen and leads to the assessment`, async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 760 })
    await page.goto(`/patterns/${slug}/recap`)
    const assess = page.getByRole('link', { name: 'Take the assessment' })
    await expect(assess).toBeInViewport({ ratio: 1 })
    await expect(page.getByRole('region', { name: 'Code: recap.tsx' })).toBeInViewport({ ratio: 1 })
    await assess.click()
    await expect(page).toHaveURL(`/patterns/${slug}/assessment`)
    // Reading a recap is not progress. Only the assessment was opened.
    await page.goto('/')
    await expect(page.getByRole('region', { name: 'Recent activity' }).getByRole('listitem')).toHaveCount(1)
  })
}
