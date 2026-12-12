import { describe, expect, test } from 'vitest'
import { lesson as compoundComponents } from '@/content/lessons/compound-components/lesson'
import { lesson as renderProps } from '@/content/lessons/render-props/lesson'
import { lesson as stateReducer } from '@/content/lessons/state-reducer/lesson'
import type { Question } from '@/content/schema'
import { feedbackOn, grade, shuffled } from './grade'

const options = [{ text: 'A', correct: true, because: 'A is right.' }, { text: 'B', correct: false, because: 'B is not.' }]
const single: Question = { id: 'one', kind: 'single', prompt: '?', objective: 0, options }
const boolean: Question = { id: 'two', kind: 'boolean', prompt: '?', objective: 0, answer: false, because: 'It is false.' }
const bug: Question = { id: 'three', kind: 'spot-bug', prompt: '?', objective: 0, sample: 'a.tsx', line: 4, because: 'Line four does it.' }

/** The right answer to any question. */
const rightChoice = (q: Question) => (q.kind === 'boolean' ? String(q.answer) : q.kind === 'spot-bug' ? String(q.line) : String(q.options.findIndex((o) => o.correct)))

describe('feedback', () => {
  test.each<[Question, string, boolean, string]>([
    [single, '0', true, 'A is right.'],
    [single, '1', false, 'B is not.'],
    [boolean, 'false', true, 'It is false.'],
    [boolean, 'true', false, 'It is false.'],
    [bug, '4', true, 'Line four does it.'],
  ])('%o answered %s', (question, choice, right, text) => expect(feedbackOn(question, choice)).toEqual({ right, text }))

  test('a wrong line does not say which line is right', () => {
    const { right, text } = feedbackOn(bug, '2')
    expect(right).toBe(false)
    expect(text).toContain('Line 2 is not the cause')
    expect(text).not.toMatch(/four|4/)
  })
})

test('the score is the share of right answers', () => {
  const all = [single, boolean, bug]
  expect(grade(all, { one: '0', two: 'false', three: '4' })).toEqual({ score: 100, wrong: [] })
  expect(grade(all, { one: '1', two: 'false', three: '4' })).toEqual({ score: (2 / 3) * 100, wrong: ['one'] })
  expect(grade(all, { one: '0' })).toEqual({ score: (1 / 3) * 100, wrong: ['two', 'three'] })
})

test.each([compoundComponents, renderProps, stateReducer].map((l) => [l.id, l.assessment] as const))('%s can be answered perfectly, and every other answer is wrong', (_, questions) => {
  expect(grade(questions, Object.fromEntries(questions.map((q) => [q.id, rightChoice(q)])))).toEqual({ score: 100, wrong: [] })
  for (const q of questions) if ('options' in q) expect(q.options.filter((_, i) => feedbackOn(q, String(i)).right)).toHaveLength(1)
})

describe('order of options', () => {
  test('keeps every option, and is the same for the same attempt', () => {
    expect([...shuffled(4, 7)].sort()).toEqual([0, 1, 2, 3])
    expect(shuffled(4, 7)).toEqual(shuffled(4, 7))
  })
  test('puts the right answer, which is first in the content, in every place about equally often', () => {
    const places = [0, 0, 0, 0]
    for (let seed = 0; seed < 4000; seed++) places[shuffled(4, seed).indexOf(0)]! += 1
    for (const count of places) expect(count).toBeGreaterThan(850)
  })
})
