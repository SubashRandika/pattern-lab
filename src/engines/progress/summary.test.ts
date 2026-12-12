import { expect, test } from 'vitest'
import type { Evidence, EvidenceInput } from './evidence'
import { bestScore, challengeStatus, completedSections, levelOf, recentActivity } from './summary'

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

const on = (day: string, input: EvidenceInput): Evidence => ({ ...did(input), localDay: day })
const scored = (score: number) => did({ type: 'assessment-submitted', lessonId: 'a', score, wrong: [] })
const ran = (passed: number, total = 7) => did({ type: 'challenge-run', lessonId: 'a', passed, total, assisted: false })

test('the best assessment score counts, not the latest', () => {
  expect(bestScore([], 'a')).toBeNull()
  expect(bestScore([scored(50), scored(87.5), scored(75)], 'a')).toBe(87.5)
  expect(bestScore([scored(50)], 'b')).toBeNull()
})
test.each([[79.9, false], [80, true], [100, true]])('a score of %s completes the assessment: %s', (score, done) => {
  expect(completedSections([scored(score)], 'a').has('assessment')).toBe(done)
})
test.each([[6, false], [7, true]])('passing %s of 7 checks completes the challenge: %s', (passed, done) => {
  expect(completedSections([ran(passed)], 'a').has('challenge')).toBe(done)
})
test('a challenge remembers its best try and how many failed', () => {
  expect(challengeStatus([], 'a')).toEqual({ passed: false, passedAlone: false, best: null, failedTries: 0, solutionShown: false, assisted: false })
  expect(challengeStatus([ran(2), ran(5), ran(4)], 'a')).toMatchObject({ passed: false, best: { passed: 5, total: 7 }, failedTries: 3 })
  expect(challengeStatus([ran(7), ran(3)], 'a')).toMatchObject({ passed: true, best: { passed: 7, total: 7 }, failedTries: 1 })
})
test('a pass with help is not a pass alone', () => {
  const helped = did({ type: 'challenge-run', lessonId: 'a', passed: 7, total: 7, assisted: true })
  expect(challengeStatus([helped], 'a')).toMatchObject({ passed: true, passedAlone: false })
  expect(challengeStatus([helped, ran(7)], 'a')).toMatchObject({ passed: true, passedAlone: true })
})
test('after seeing the solution, a pass is assisted until the learner starts again on a later day', () => {
  const shown = on('2026-01-02', { type: 'solution-revealed', lessonId: 'a' })
  const started = (day: string) => on(day, { type: 'challenge-started', lessonId: 'a' })
  const assisted = (...evidence: Evidence[]) => challengeStatus(evidence, 'a').assisted
  expect(assisted(started('2026-01-01'))).toBe(false)
  expect(assisted(started('2026-01-01'), shown)).toBe(true)
  expect(assisted(shown, started('2026-01-02'))).toBe(true)
  expect(assisted(shown, started('2026-01-03'))).toBe(false)
  expect(assisted(shown, started('2026-01-03'), on('2026-01-04', { type: 'solution-revealed', lessonId: 'a' }))).toBe(true)
})
