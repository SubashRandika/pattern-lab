import { describe, expect, test } from 'vitest'
import { completed, on, opened, ran, revealed, scored } from '@/test/evidence'
import { firstDay, missedQuestions, revision, streak, studyDays } from './study'

describe('streaks', () => {
  const days = (...list: string[]) => list.map((day) => scored(50, day))

  test('only real study counts: not visits, starting a challenge or reading its solution', () => {
    expect(studyDays([opened(), revealed(), on('2026-01-01', { type: 'challenge-started', lessonId: 'a' })])).toEqual([])
    expect(studyDays([...completed(1, '2026-01-03'), scored(0, '2026-01-02'), ran(0, '2026-01-01'), ran(0, '2026-01-01')])).toEqual(['2026-01-01', '2026-01-02', '2026-01-03'])
  })
  test('no study, no streak', () => expect(streak([], '2026-01-05')).toEqual({ current: 0, longest: 0, today: false }))
  test('counts days in a row up to today', () => expect(streak(days('2026-01-03', '2026-01-04', '2026-01-05'), '2026-01-05')).toEqual({ current: 3, longest: 3, today: true }))
  test('is kept until the end of the next day', () => {
    const studied = days('2026-01-03', '2026-01-04')
    expect(streak(studied, '2026-01-05')).toEqual({ current: 2, longest: 2, today: false })
    expect(streak(studied, '2026-01-06')).toEqual({ current: 0, longest: 2, today: false })
  })
  test('a missed day starts again, and the longest is remembered', () => {
    expect(streak(days('2026-01-01', '2026-01-02', '2026-01-03', '2026-01-05'), '2026-01-05')).toEqual({ current: 1, longest: 3, today: true })
  })
  test('carries over the end of a year', () => expect(streak(days('2025-12-31', '2026-01-01'), '2026-01-01').current).toBe(2))
  test('days in the future are ignored', () => expect(streak(days('2026-01-05', '2026-01-06'), '2026-01-05')).toEqual({ current: 1, longest: 1, today: true }))
})

describe('missed questions', () => {
  test('come from the latest assessment, not an earlier one', () => {
    expect(missedQuestions([], 'a')).toEqual([])
    expect(missedQuestions([scored(50, '2026-01-01', ['q1', 'q2']), scored(80, '2026-01-02', ['q3'])], 'a')).toEqual(['q3'])
    expect(missedQuestions([scored(50, '2026-01-01', ['q1']), scored(100, '2026-01-02')], 'a')).toEqual([])
    expect(missedQuestions([scored(50, '2026-01-01', ['q1'])], 'b')).toEqual([])
  })
})

describe('revision', () => {
  const due = (...evidence: Parameters<typeof revision>[0]) => revision(evidence, 'a')

  test('is not suggested before the learner has practised', () => {
    expect(due()).toBeNull()
    expect(due(...completed(7))).toBeNull()
    expect(due(ran(0))).toBeNull()
  })
  test('is first due 7 days after the last study', () => {
    expect(due(scored(100, '2026-01-01'))).toEqual({ due: '2026-01-08', because: 'time' })
    expect(due(scored(100, '2026-01-01'), ran(7, '2026-01-05'))).toEqual({ due: '2026-01-12', because: 'time' })
  })
  test.each([['a day early', '2026-01-07', '2026-01-14'], ['on time', '2026-01-08', '2026-01-29'], ['late', '2026-01-20', '2026-02-10']])(
    'coming back %s', (_, back, next) => expect(due(scored(100, '2026-01-01'), scored(100, back))?.due).toBe(next))
  test('is then due after 21 and 60 days, and every 60 days from there', () => {
    const studied = ['2026-01-01', '2026-01-08', '2026-01-29']
    expect(due(...studied.map((day) => scored(100, day)))?.due).toBe('2026-03-30')
    expect(due(...[...studied, '2026-03-30'].map((day) => scored(100, day)))?.due).toBe('2026-05-29')
  })
  test('a long pause before practising does not count as revision', () => {
    expect(due(...completed(3, '2026-01-01'), scored(100, '2026-02-01'))?.due).toBe('2026-02-08')
  })
  test('missed questions are due 2 days after the assessment', () => {
    const missed = scored(50, '2026-01-01', ['q1'])
    expect(due(missed)).toEqual({ due: '2026-01-03', because: 'mistakes' })
    // Other work does not put it off. A better assessment does away with it.
    expect(due(missed, ran(7, '2026-01-02'))).toEqual({ due: '2026-01-03', because: 'mistakes' })
    expect(due(missed, scored(100, '2026-01-02'))).toEqual({ due: '2026-01-09', because: 'time' })
  })
  test('visits do not put revision off', () => expect(due(scored(100, '2026-01-01'), opened('2026-01-06'))?.due).toBe('2026-01-08'))
})

test('finds the day something first became true', () => {
  const evidence = [scored(50, '2026-01-01'), scored(70, '2026-01-02'), scored(90, '2026-01-03'), scored(95, '2026-01-04')]
  const reached = (score: number) => firstDay(evidence, (list) => list.some((e) => e.type === 'assessment-submitted' && e.score >= score))
  expect(reached(40)).toBe('2026-01-01')
  expect(reached(80)).toBe('2026-01-03')
  expect(reached(95)).toBe('2026-01-04')
  expect(reached(100)).toBeNull()
  expect(firstDay([], () => false)).toBeNull()
})
