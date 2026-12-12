import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { topics } from '@/content/topics'
import type { Evidence } from '@/engines/progress/evidence'
import { ActivityList } from './activity-list'

const base = { id: 'a', v: 1, at: '2026-01-05T10:00:00.000Z', localDay: '2026-01-05', lessonId: 'render-props' } as const

test('says what to do when there is nothing yet', () => {
  render(<ActivityList evidence={[]} topics={topics} />)
  expect(screen.getByText(/Open a lesson/)).toBeVisible()
})
test.each<[Evidence, string]>([
  [{ ...base, type: 'section-opened', section: 'concept' }, 'Opened Understand the concept in Render Props'],
  [{ ...base, type: 'section-completed', section: 'concept' }, 'Completed Understand the concept in Render Props'],
  [{ ...base, type: 'assessment-submitted', score: 83.3, wrong: [] }, 'Scored 83% in the assessment in Render Props'],
  [{ ...base, type: 'challenge-run', passed: 3, total: 5, assisted: false }, 'Passed 3 of 5 challenge checks in Render Props'],
  [{ ...base, type: 'challenge-started' }, 'Started the challenge in Render Props'],
  [{ ...base, type: 'solution-revealed' }, 'Viewed the challenge solution in Render Props'],
])('describes activity: %#', (evidence, words) => {
  render(<ActivityList evidence={[evidence]} topics={topics} />)
  expect(screen.getByRole('listitem')).toHaveTextContent(words)
  expect(screen.getByText('5 Jan 2026')).toBeVisible()
})
test('leaves out lessons that no longer exist', () => {
  render(<ActivityList evidence={[{ ...base, lessonId: 'gone', type: 'solution-revealed' }]} topics={topics} />)
  expect(screen.queryByRole('listitem')).toBeNull()
})
