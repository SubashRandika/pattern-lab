import { expect, test } from '@playwright/test'
import { openSections } from './lesson-helpers'
import { openPlayground, preview, replaceCode } from './playground-helpers'
import { topics } from '../src/content/topics'
import { levelIn } from './progress-helpers'
import { challenges, checks, lessons, openChallenge, solutionOf, takeAssessment, tryCode } from './prove-helpers'

// The learner journey in CLAUDE.md section 13.3, for every lesson.
for (const lesson of lessons) {
  const topic = topics.find((t) => t.id === lesson.id)!
  const { sections } = topic
  const withChallenge = challenges.find((l) => l.id === lesson.id)
  const top = withChallenge ? 'Mastered' : 'Proficient'

  test(`${lesson.id}: from the overview to ${top}`, async ({ page }) => {
    test.setTimeout(120_000)
    await page.goto('/')
    await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Pattern Library' }).click()
    await page.getByRole('main').locator(`a[href="/patterns/${lesson.id}"]`).first().click()
    await page.getByRole('link', { name: 'Start the lesson' }).click()

    for (const section of ['discover', 'concept', 'implementation', 'applications', 'mistakes'] as const) {
      if (!sections.includes(section)) continue
      await page.goto(`/patterns/${lesson.id}/${section}`)
      await page.getByRole('button', { name: 'I understand this' }).click()
      await expect(page.getByText('Section completed')).toBeVisible()
    }

    if (lesson.scene) {
      await page.goto(`/patterns/${lesson.id}/visualize`)
      const steps = page.getByRole('list', { name: 'Steps', exact: true }).getByRole('button')
      await expect(steps.first()).toBeVisible()
      for (const step of await steps.all()) await step.click()
    }

    if (lesson.playground) {
      await openPlayground(page, lesson.id)
      await replaceCode(page, `export function ${lesson.playground.component}() { return <p>My own version</p> }`)
      await expect(preview(page).getByText('My own version')).toBeVisible()
    }

    await page.goto(`/patterns/${lesson.id}/assessment`)
    await page.getByRole('button', { name: 'Start the assessment' }).click()
    await takeAssessment(page, lesson)
    await expect(page.getByText('Your level in this lesson: Proficient')).toBeVisible()
    if (withChallenge) {
      await expect(page.getByRole('link', { name: 'Pass every check of the challenge on your own' })).toBeVisible()
      await openChallenge(page, withChallenge)
      await tryCode(page, solutionOf(withChallenge), 'All 7 checks pass')
      await expect(checks(page).getByText('Your level in this lesson: Mastered')).toBeVisible()
    } else await expect(page.getByText('Mastered has to be proven in a coding challenge, and this lesson has none.')).toBeVisible()
    await expect(page.getByRole('region', { name: 'Where to go next' })).toBeVisible()
    await expect((await openSections(page)).getByRole('link', { name: /, completed/ })).toHaveCount(sections.length)

    await page.goto('/mastery')
    await expect(levelIn(page, topic.title)).toHaveText(top)
    await expect(page.getByRole('region', { name: 'Achievements' }).getByRole('listitem').filter({ hasText: withChallenge ? 'Pattern master' : 'Pattern proficient' })).toContainText('Earned: Today')
    const activity = page.getByRole('region', { name: 'Activity' })
    if (withChallenge) await expect(activity.getByText('Passed 7 of 7 challenge checks')).toBeVisible()
    await expect(activity.getByText('Scored 100% in the assessment')).toBeVisible()
  })
}
