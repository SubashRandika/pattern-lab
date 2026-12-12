import { expect, test } from 'vitest'
import type { Evidence } from '@/engines/progress/evidence'
import type { Position } from '@/features/explorer/position'
import { completed, on, opened, ran, scored } from '@/test/evidence'
import { threeTopics as topics } from '@/test/topics'
import { nextStep } from './next-step'

const nowhere: Position = { latest: null, sections: {} }
const step = (place: Position, evidence: Evidence[] = []) => nextStep(topics, place, evidence)
const mastered = (lesson: string) => [...completed(7, '2026-01-01', lesson), scored(100, '2026-01-01', [], lesson), ran(7, '2026-01-01', false, lesson)]

test('a new learner starts with the first lesson', () =>
  expect(step(nowhere)).toMatchObject({ kind: 'start', topic: { id: 'compound-components' }, href: '/patterns/compound-components' }))
test('a returning learner goes back to where they were', () =>
  expect(step({ latest: 'render-props', sections: { 'render-props': 'mistakes' } })).toMatchObject({ kind: 'continue', topic: { id: 'render-props' }, section: { title: 'Common mistakes' }, href: '/patterns/render-props/mistakes' }))
test('a lesson that has been removed is skipped', () =>
  expect(step({ latest: 'gone', sections: { gone: 'concept' } })).toMatchObject({ kind: 'start' }))
test('without a saved place, the records say where the learner was', () =>
  expect(step(nowhere, [opened('2026-01-01', 'state-reducer'), on('2026-01-02', { type: 'section-opened', lessonId: 'render-props', section: 'concept' }), opened('2026-01-03', 'gone')]))
    .toMatchObject({ kind: 'continue', href: '/patterns/render-props/concept' }))
test('after mastering a lesson, the first one not mastered is next', () => {
  const place: Position = { latest: 'compound-components', sections: { 'compound-components': 'challenge' } }
  expect(step(place, mastered('compound-components'))).toMatchObject({ kind: 'next', topic: { id: 'render-props' }, mastered: { id: 'compound-components' }, href: '/patterns/render-props' })
  expect(step(place, [...mastered('compound-components'), ...mastered('render-props')])).toMatchObject({ kind: 'next', topic: { id: 'state-reducer' } })
})
test('a lesson begun earlier is picked up where it was left', () =>
  expect(step({ latest: 'compound-components', sections: { 'compound-components': 'challenge', 'render-props': 'visualize' } }, mastered('compound-components')))
    .toMatchObject({ kind: 'next', href: '/patterns/render-props/visualize' }))
test('with everything mastered, there is nothing left to begin', () =>
  expect(step({ latest: 'render-props', sections: { 'render-props': 'challenge' } }, topics.flatMap((t) => mastered(t.id)))).toMatchObject({ kind: 'done', topic: { id: 'render-props' }, href: '/mastery' }))
