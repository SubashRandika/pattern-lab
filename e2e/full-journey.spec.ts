import { expect, test } from '@playwright/test'
import { openSections } from './lesson-helpers'
import { openPlayground, preview, replaceCode } from './playground-helpers'
import { topics } from '../src/content/topics'
import { levelIn } from './progress-helpers'
import { checks, lessons, openChallenge, solutionOf, takeAssessment, tryCode } from './prove-helpers'

// The learner journey in CLAUDE.md section 13.3, for every lesson.
for (const lesson of lessons) {
  test(`${lesson.id}: from the overview to a solved challenge`, async ({ page }) => {
    test.setTimeout(120_000)
    await page.goto('/')
    await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Pattern Library' }).click()
    await page.getByRole('main').locator(`a[href="/patterns/${lesson.id}"]`).first().click()
    await page.getByRole('link', { name: 'Start the lesson' }).click()

    for (const section of ['discover', 'concept', 'implementation', 'applications', 'mistakes']) {
      await page.goto(`/patterns/${lesson.id}/${section}`)
      await page.getByRole('button', { name: 'I understand this' }).click()
      await expect(page.getByText('Section completed')).toBeVisible()
    }

    await page.goto(`/patterns/${lesson.id}/visualize`)
    const steps = page.getByRole('list', { name: 'Steps', exact: true }).getByRole('button')
    await expect(steps.first()).toBeVisible()
    for (const step of await steps.all()) await step.click()

    await openPlayground(page, lesson.id)
    await replaceCode(page, `export function ${lesson.playground.component}() { return <p>My own version</p> }`)
    await expect(preview(page).getByText('My own version')).toBeVisible()

    await page.goto(`/patterns/${lesson.id}/assessment`)
    await page.getByRole('button', { name: 'Start the assessment' }).click()
    await takeAssessment(page, lesson)
    await expect(page.getByText('Your level in this lesson: Proficient')).toBeVisible()
    await expect(page.getByRole('link', { name: 'Pass every check of the challenge on your own' })).toBeVisible()

    await openChallenge(page, lesson)
    await tryCode(page, solutionOf(lesson), 'All 7 checks pass')
    await expect(checks(page).getByText('Your level in this lesson: Mastered')).toBeVisible()
    await expect((await openSections(page)).getByRole('link', { name: /, completed/ })).toHaveCount(9)

    await page.goto('/mastery')
    await expect(levelIn(page, topics.find((t) => t.id === lesson.id)!.title)).toHaveText('Mastered')
    await expect(page.getByRole('region', { name: 'Achievements' }).getByRole('listitem').filter({ hasText: 'Pattern master' })).toContainText('Earned: Today')
    const activity = page.getByRole('region', { name: 'Activity' })
    await expect(activity.getByText('Passed 7 of 7 challenge checks')).toBeVisible()
    await expect(activity.getByText('Scored 100% in the assessment')).toBeVisible()
  })
}
