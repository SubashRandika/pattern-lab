import { expect, test } from 'vitest'
import { fixtureScene } from '@/test/scene-fixture'
import { frameAt } from './frame'

const node = (step: number, id: string) => frameAt(fixtureScene, step).nodes.find((n) => n.id === id)

test('shows the statuses and values of a step', () => expect(node(0, 'a')).toMatchObject({ status: 'rendering', value: 'x = 1' }))
test('a status does not carry over, but a value does', () => expect(node(1, 'a')).toMatchObject({ status: 'idle', value: 'x = 1' }))
test('a later value replaces an earlier one', () => expect(node(2, 'a')?.value).toBe('x = 2'))
test('a step looks the same however it is reached', () => expect(node(0, 'a')?.value).toBe('x = 1'))
test('a node that is never mentioned is idle', () => expect(node(2, 'c')).toMatchObject({ status: 'idle', value: undefined }))
test('lists the edges in use', () => {
  expect([...frameAt(fixtureScene, 0).active]).toEqual(['ab'])
  expect([...frameAt(fixtureScene, 1).active]).toEqual([])
})
test('anything React runs is shown running, even a function that is only marked active', () => {
  const scene = { ...fixtureScene, steps: [{ ...fixtureScene.steps[0]!, set: { b: { status: 'active' as const }, c: { status: 'active' as const } }, runs: ['Child'] }] }
  const statuses = frameAt(scene, 0).nodes.map((n) => n.status)
  expect(statuses).toEqual(['idle', 'rendering', 'active'])
})
