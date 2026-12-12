import { readFileSync } from 'node:fs'
import { AxeBuilder } from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { topics } from '../src/content/topics'
import { chooseFile, importProgress, learned, lessonIn, levelIn, progressFile, ran, saved, scored } from './progress-helpers'

test('the tracker says what the next level needs, and links to it', async ({ page }) => {
  await importProgress(page, [...learned('render-props', 0), scored('render-props', 0, 62.5)])
  await page.goto('/mastery')
  await expect(levelIn(page, 'Render Props')).toHaveText('Practicing')
  const lesson = lessonIn(page, 'Render Props')
  await expect(lesson).toContainText('To reach Proficient:')
  await expect(lesson.getByRole('listitem').filter({ hasText: 'Complete every section before the assessment (7 of 7 done)' }).getByRole('img', { name: 'Done:' })).toBeVisible()
  await lesson.getByRole('link', { name: 'Score 80% or more in the assessment (best so far: 63%)' }).click()
  await expect(page).toHaveURL('/patterns/render-props/assessment')
})

test('a challenge solved with help is not mastery', async ({ page }) => {
  await importProgress(page, [...learned('render-props', 0), scored('render-props', 0, 100), { daysAgo: 0, lessonId: 'render-props', type: 'solution-revealed' }, ran('render-props', 0, 7, true)])
  await page.goto('/mastery')
  await expect(levelIn(page, 'Render Props')).toHaveText('Proficient')
  await expect(lessonIn(page, 'Render Props')).toContainText('Challenge solved with help.')
  await expect(lessonIn(page, 'Render Props')).toContainText('from the starter code on another day')
})

test('missed questions become weak areas, and revision is suggested when it is due', async ({ page }) => {
  await importProgress(page, [scored('compound-components', 0, 75, ['how', 'renders']), scored('render-props', 7, 100), scored('state-reducer', 6, 100)])
  await page.goto('/')
  const revise = page.getByRole('region', { name: 'Worth revising' })
  await expect(revise.getByRole('heading', { level: 3 })).toHaveText(['Render Props', 'Compound Components'])
  await expect(revise).toContainText('You missed questions about:Share state between related components with context')
  await expect(revise.getByText('Revision due')).toHaveCount(1)
  await page.goto('/mastery')
  await expect(lessonIn(page, 'State Reducer')).toContainText('Next revision: Tomorrow')
  await lessonIn(page, 'Render Props').getByRole('link', { name: 'Read the recap, then take the assessment' }).click()
  await expect(page).toHaveURL('/patterns/render-props/recap')
  await expect(page.getByRole('heading', { name: 'Remember' })).toBeVisible()
  await page.getByRole('link', { name: 'Take the assessment' }).click()
  await expect(page).toHaveURL('/patterns/render-props/assessment')
})

test('a streak counts study, not visits', async ({ page }) => {
  await importProgress(page, [ran('render-props', 2, 0), scored('render-props', 1, 50)])
  await page.goto('/patterns/render-props/discover')
  await page.goto('/')
  const progress = page.getByRole('region', { name: 'Your progress' })
  await expect(progress).toContainText('2 days in a row')
  await expect(progress).toContainText('Study today to keep it going.')
  await page.goto('/patterns/render-props/discover')
  await page.getByRole('button', { name: 'I understand this' }).click()
  await expect(page.getByText('Section completed')).toBeVisible()
  await page.goto('/')
  await expect(progress).toContainText('3 days in a row')
  await expect(progress.getByRole('list', { name: 'The last seven days' }).getByText('studied')).toHaveCount(3)
})

test('after mastering a lesson, the overview moves on', async ({ page }) => {
  const mastered = (id: string) => [{ daysAgo: 1, lessonId: id, type: 'section-opened', section: 'challenge' }, ...learned(id, 0), scored(id, 0, 100), ran(id, 0, 7)]
  await importProgress(page, mastered('compound-components'))
  const next = page.getByRole('region', { name: 'Next step' })
  await page.goto('/')
  await expect(next).toContainText('You have mastered Compound Components.')
  await expect(next.getByRole('link', { name: 'Open the lesson' })).toHaveAttribute('href', '/patterns/children-composition')
  await importProgress(page, topics.filter((t) => t.id !== 'compound-components').flatMap((t) => mastered(t.id)))
  await page.goto('/')
  await expect(next).toContainText('You have finished every lesson here.')
  await page.goto('/paths/advanced-react-patterns')
  await expect(page.getByText('You have completed this path')).toBeVisible()
  await page.goto('/mastery')
  await expect(page.getByRole('region', { name: 'Achievements' })).toContainText('8 of 8 earned')
})

test('an export can be imported into a clean browser', async ({ page, browser }) => {
  await importProgress(page, [{ daysAgo: 1, lessonId: 'render-props', type: 'section-opened', section: 'mistakes' }, ...learned('render-props', 1), scored('render-props', 0, 100)])
  const download = page.waitForEvent('download')
  await page.getByRole('button', { name: 'Export progress' }).click()
  const file = await download
  expect(file.suggestedFilename()).toMatch(/^patternlab-progress-\d{4}-\d{2}-\d{2}\.json$/)
  await expect(saved(page)).toContainText('Exported 9 activities.')
  const text = readFileSync(await file.path(), 'utf8')

  const other = await (await browser.newContext()).newPage()
  await other.goto('/settings')
  await expect(saved(other)).toContainText('Nothing saved yet.')
  await expect(other.getByRole('button', { name: 'Export progress' })).toBeDisabled()
  await chooseFile(other, text)
  await expect(saved(other)).toContainText('Imported 9 activities added.')
  await chooseFile(other, text)
  await expect(saved(other)).toContainText('Imported 0 activities added. 9 activities were already here.')
  await other.reload()
  await expect(saved(other)).toHaveText('9 activities saved in this browser.')
  await other.goto('/mastery')
  await expect(levelIn(other, 'Render Props')).toHaveText('Proficient')
  await other.goto('/')
  await expect(other.getByRole('region', { name: 'Next step' })).toContainText('You were on “Common mistakes”.')
  await other.context().close()
})

test('a file that cannot be imported is explained, and changes nothing', async ({ page }) => {
  await importProgress(page, [scored('render-props', 0, 50)])
  for (const [text, reason] of [
    ['not progress', 'This is not a PatternLab progress file.'],
    ['{"app":"other"}', 'This is not a PatternLab progress file.'],
    [progressFile([], { format: 2 }), 'This file comes from a newer version of PatternLab.'],
  ] as const) {
    await chooseFile(page, text)
    await expect(saved(page)).toContainText(`Not imported ${reason} Your progress has not changed.`)
  }
  await chooseFile(page, progressFile([scored('render-props', 0, 50), scored('render-props', 0, 5000)]))
  await expect(saved(page)).toContainText('Imported 1 activity added. 1 activity could not be read and was left out.')
  await expect(saved(page)).toContainText('2 activities saved in this browser.')
})

for (const theme of ['dark', 'light']) {
  test(`screens full of progress are accessible and fit every width in ${theme}`, async ({ page }) => {
    test.slow()
    await page.addInitScript((t) => localStorage.setItem('pl-theme', t), theme)
    await importProgress(page, [
      ...learned('compound-components', 9), scored('compound-components', 8, 87.5, ['how']), ran('compound-components', 8, 7),
      ...learned('render-props', 2), scored('render-props', 1, 62.5, ['who']), ran('render-props', 0, 3),
    ])
    for (const route of ['/settings', '/', '/mastery', '/paths/advanced-react-patterns']) {
      if (route !== '/settings') await page.goto(route)
      if (route === '/') await expect(page.getByText('Revision due')).toBeVisible()
      for (const width of [360, 768, 1024, 1440]) {
        await page.setViewportSize({ width, height: 900 })
        expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), `sideways scroll on ${route} at ${width}px`).toBeLessThanOrEqual(0)
        const { violations } = await new AxeBuilder({ page }).analyze()
        expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(' ')}`), `${route} at ${width}px`).toEqual([])
      }
    }
  })
}
