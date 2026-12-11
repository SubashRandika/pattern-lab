import { expect, test } from 'vitest'
import { topics } from '@/content/topics'
import { nextStep } from './next-step'

test('a new learner starts with the first lesson', () =>
  expect(nextStep(topics, { latest: null, sections: {} })).toMatchObject({ kind: 'start', topic: { id: 'compound-components' }, href: '/patterns/compound-components' }))
test('a returning learner goes back to where they were', () =>
  expect(nextStep(topics, { latest: 'render-props', sections: { 'render-props': 'mistakes' } })).toMatchObject({ kind: 'continue', topic: { id: 'render-props' }, section: { title: 'Common mistakes' }, href: '/patterns/render-props/mistakes' }))
test('a lesson that has been removed is skipped', () =>
  expect(nextStep(topics, { latest: 'gone', sections: { gone: 'concept' } })).toMatchObject({ kind: 'start' }))
