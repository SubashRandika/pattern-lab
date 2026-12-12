import { expect, test } from 'vitest'
import { questionGoals } from '@/content'
import { weakAreas } from './goals'

const goals = { q1: 'Share state', q2: 'Type it', q3: 'Type it' }
test('names each objective once, most missed first', () => expect(weakAreas(['q1', 'q2', 'q3'], goals)).toEqual(['Type it', 'Share state']))
test('a question that no longer exists is left out', () => expect(weakAreas(['gone'], goals)).toEqual([]))
test('a lesson that no longer exists has none', () => expect(weakAreas(['q1'], undefined)).toEqual([]))
test('every lesson says what its questions test', () => {
  expect(questionGoals['compound-components']).toMatchObject({ fit: 'Spot a component that has outgrown its props', how: 'Share state between related components with context' })
})
