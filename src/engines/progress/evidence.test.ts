import { describe, expect, test } from 'vitest'
import { parseEvidence, toLocalDay } from './evidence'

const opened = { id: 'a', v: 1, at: '2026-12-11T10:00:00.000Z', localDay: '2026-12-11', lessonId: 'render-props', type: 'section-opened', section: 'discover' }

describe('parseEvidence', () => {
  test.each([
    ['section opened', opened],
    ['section completed', { ...opened, type: 'section-completed' }],
    ['assessment', { ...opened, section: undefined, type: 'assessment-submitted', score: 80, wrong: ['q1'] }],
    ['challenge run', { ...opened, section: undefined, type: 'challenge-run', passed: 3, total: 5, assisted: false }],
    ['challenge started', { ...opened, section: undefined, type: 'challenge-started' }],
    ['solution revealed', { ...opened, section: undefined, type: 'solution-revealed' }],
  ])('accepts a valid record: %s', (_, record) => expect(parseEvidence(record)).toEqual(record))

  test.each([
    ['null', null],
    ['a string', 'evidence'],
    ['an array', []],
    ['a missing id', { ...opened, id: undefined }],
    ['an unknown type', { ...opened, type: 'won-the-lottery' }],
    ['an unknown section', { ...opened, section: 'secret' }],
    ['an unreadable date', { ...opened, at: 'yesterday' }],
    ['a malformed day', { ...opened, localDay: '11/12/2026' }],
    ['a score over 100', { ...opened, type: 'assessment-submitted', score: 400, wrong: [] }],
    ['a score that is not a number', { ...opened, type: 'assessment-submitted', score: NaN, wrong: [] }],
    ['wrong answers that are not text', { ...opened, type: 'assessment-submitted', score: 50, wrong: [7] }],
    ['more checks passed than exist', { ...opened, type: 'challenge-run', passed: 6, total: 5, assisted: false }],
    ['a challenge with no checks', { ...opened, type: 'challenge-run', passed: 0, total: 0, assisted: false }],
  ])('rejects %s', (_, record) => expect(parseEvidence(record)).toBeNull())

  test('upgrades an older record step by step', () => {
    const old = { ...opened, v: -1, lessonId: undefined, lesson: 'render-props' }
    const upgrades = {
      [-1]: ({ lesson, ...rest }: Record<string, unknown>) => ({ ...rest, lessonId: lesson, v: 0 }),
      0: (r: Record<string, unknown>) => ({ ...r, v: 1 }),
    }
    expect(parseEvidence(old, upgrades)).toEqual(opened)
  })
  test('rejects an old record with no upgrade path', () => expect(parseEvidence({ ...opened, v: 0 })).toBeNull())
  test('rejects a record whose upgrade fails', () => expect(parseEvidence({ ...opened, v: 0 }, { 0: () => { throw new Error('bad') } })).toBeNull())
  test('rejects a record whose upgrade never reaches the current version', () => expect(parseEvidence({ ...opened, v: 0 }, { 0: (r) => r })).toBeNull())
  test('rejects a record from a newer version of the app', () => expect(parseEvidence({ ...opened, v: 99 })).toBeNull())
})

describe('toLocalDay', () => {
  test('uses the local calendar, even late at night', () => expect(toLocalDay(new Date(2026, 0, 5, 23, 59))).toBe('2026-01-05'))
  test('uses the local calendar just after midnight', () => expect(toLocalDay(new Date(2026, 0, 5, 0, 1))).toBe('2026-01-05'))
})
