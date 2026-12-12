import { expect, test } from 'vitest'
import type { Guide } from '@/content/schema'
import { validContent } from '@/test/content-fixture'
import { walk } from './walk'

const questions: Guide['decide'] = validContent().guides[0].decide

test('starts with the first question', () => expect(walk(questions, [])).toMatchObject({ said: [], next: { id: 'first' }, choice: null }))
test('an answer leads to the next question', () => expect(walk(questions, [1])).toMatchObject({ said: [{ question: { id: 'first' }, answer: { text: 'Yes' } }], next: { id: 'second' }, choice: null }))
test('ends with a choice', () => {
  expect(walk(questions, [0])).toMatchObject({ next: null, choice: { choose: 'A' } })
  expect(walk(questions, [1, 0])).toMatchObject({ next: null, choice: { choose: 'B' } })
})
