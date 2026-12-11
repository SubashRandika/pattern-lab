import { expect, test } from 'vitest'
import type { Evidence, EvidenceInput } from './evidence'
import { completedSections, levelOf, recentActivity } from './summary'

let n = 0
const did = (input: EvidenceInput): Evidence => ({ ...input, id: `e${n++}`, v: 1, at: new Date(2026, 0, 1, 0, n).toISOString(), localDay: '2026-01-01' })
const opened = did({ type: 'section-opened', lessonId: 'a', section: 'discover' })
const completed = did({ type: 'section-completed', lessonId: 'a', section: 'concept' })

test('a lesson with no evidence is not started', () => expect(levelOf([opened], 'b')).toBe('Not Started'))
test('opening a section means exploring', () => expect(levelOf([opened], 'a')).toBe('Exploring'))
test('only completed sections count as complete', () => {
  expect([...completedSections([opened, completed], 'a')]).toEqual(['concept'])
  expect([...completedSections([opened, completed], 'b')]).toEqual([])
})
test('recent activity is newest first and limited', () => expect(recentActivity([opened, completed], 1)).toEqual([completed]))
test('recent activity does not reorder the original list', () => {
  const list = [opened, completed]
  recentActivity(list, 5)
  expect(list).toEqual([opened, completed])
})
