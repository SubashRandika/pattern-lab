import { describe, expect, test } from 'vitest'
import { completed, on, opened, ran, revealed, scored } from '@/test/evidence'
import type { Evidence } from './evidence'
import { allSections, coreSections, type LessonShape } from '@/lib/sections'
import { levelOf, nextLevel, topLevel, type Level } from './level'

const full: LessonShape = { id: 'a', sections: allSections }

/** Both sides of every threshold in PRD section 5. */
test.each<[Level, string, Evidence[]]>([
  ['Not Started', 'nothing', []],
  ['Not Started', 'activity in another lesson', [opened('2026-01-01', 'b')]],
  ['Exploring', 'opened one section', [opened()]],
  ['Exploring', '2 sections completed', completed(2)],
  ['Learning', '3 sections completed', completed(3)],
  ['Learning', '7 sections completed', completed(7)],
  ['Learning', 'a challenge try that passed no check', [...completed(3), ran(0)]],
  ['Practicing', 'a challenge try that passed one check', [ran(1)]],
  ['Practicing', 'an assessment with a score of 0%', [scored(0)]],
  ['Practicing', 'every section, and a score just too low', [...completed(7), scored(79.9)]],
  ['Practicing', 'a passing score, and one section missing', [...completed(6), scored(80)]],
  ['Practicing', 'a solved challenge without a passing score', [...completed(7), ran(7)]],
  ['Proficient', 'every section and a score of 80%', [...completed(7), scored(80)]],
  ['Proficient', 'one challenge check still failing', [...completed(7), scored(80), ran(6)]],
  ['Proficient', 'a challenge solved with help', [...completed(7), scored(80), revealed(), ran(7, '2026-01-01', true)]],
  ['Mastered', 'a challenge solved alone', [...completed(7), scored(80), ran(7)]],
])('%s: %s', (level, _, evidence) => expect(levelOf(evidence, full)).toBe(level))

test('the same section completed on three days is still one section', () => {
  expect(levelOf(['2026-01-01', '2026-01-02', '2026-01-03'].flatMap((day) => completed(1, day)), full)).toBe('Exploring')
})
test('the two results sections do not count towards the seven', () => {
  const results = (['assessment', 'challenge'] as const).map((section) => on('2026-01-01', { type: 'section-completed', lessonId: 'a', section }))
  expect(levelOf([...completed(1), ...results], full)).toBe('Exploring')
})
test('a level never goes down, whatever happens next', () => {
  const mastered = [...completed(7), scored(100), ran(7)]
  expect(levelOf([...mastered, scored(10), revealed(), ran(0, '2026-01-02', true)], full)).toBe('Mastered')
})

describe('what the next level needs', () => {
  const next = (...evidence: Evidence[]) => nextLevel(evidence, full)

  test('Exploring: open the lesson', () => expect(next()).toEqual({ level: 'Exploring', needs: [{ kind: 'open', done: false }] }))
  test('Learning: how many sections are left, and which is first', () => {
    expect(next(...completed(2))).toEqual({ level: 'Learning', needs: [{ kind: 'sections', done: false, completed: 2, needed: 3, total: 7, next: 'visualize' }] })
  })
  test('Practicing: try to use it', () => expect(next(...completed(3))).toEqual({ level: 'Practicing', needs: [{ kind: 'practice', done: false }] }))
  test('Proficient: the part already done is marked', () => {
    expect(next(...completed(7), scored(60))).toEqual({
      level: 'Proficient',
      needs: [{ kind: 'sections', done: true, completed: 7, needed: 7, total: 7, next: null }, { kind: 'score', done: false, best: 60 }],
    })
    expect(next(scored(90))?.needs).toEqual([{ kind: 'sections', done: false, completed: 0, needed: 7, total: 7, next: 'discover' }, { kind: 'score', done: true, best: 90 }])
  })
  test('Mastered: solve the challenge, starting again if the solution was seen', () => {
    const proficient = [...completed(7), scored(80)]
    expect(next(...proficient)).toEqual({ level: 'Mastered', needs: [{ kind: 'challenge', done: false, assisted: false }] })
    expect(next(...proficient, revealed())?.needs).toEqual([{ kind: 'challenge', done: false, assisted: true }])
  })
  test('nothing after Mastered', () => expect(next(...completed(7), scored(80), ran(7))).toBeNull())
})

describe('a short lesson', () => {
  const done = (...ids: LessonShape['sections'][number][]) => ids.map((section) => on('2026-01-01', { type: 'section-completed', lessonId: 'a', section }))
  const short: LessonShape = { id: 'a', sections: coreSections }
  const withChallenge: LessonShape = { id: 'a', sections: [...coreSections, 'challenge'] }
  const learned = done('discover', 'concept', 'implementation', 'mistakes')

  test('needs only the sections it has', () => {
    expect(levelOf([...learned, scored(80)], short)).toBe('Proficient')
    expect(levelOf([...learned.slice(1), scored(80)], short)).toBe('Practicing')
    expect(nextLevel([scored(80)], short)?.needs[0]).toEqual({ kind: 'sections', done: false, completed: 0, needed: 4, total: 4, next: 'discover' })
  })
  test('ends at Proficient without a challenge, even with old records of one', () => {
    expect(topLevel(short)).toBe('Proficient')
    expect(levelOf([...learned, scored(100), ran(7)], short)).toBe('Proficient')
    expect(nextLevel([...learned, scored(100)], short)).toBeNull()
  })
  test('can be mastered when it has a challenge', () => {
    expect(topLevel(withChallenge)).toBe('Mastered')
    expect(levelOf([...learned, scored(80), ran(7)], withChallenge)).toBe('Mastered')
  })
  test('a section it does not have does not count', () => expect(levelOf(done('visualize', 'playground', 'applications'), short)).toBe('Exploring'))
})
