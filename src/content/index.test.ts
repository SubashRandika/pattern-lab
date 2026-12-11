// @vitest-environment node
import { expect, test } from 'vitest'
import { lessons, paths, topics } from '.'

test('every topic has a complete lesson', () => {
  expect(lessons.map((l) => l.id)).toEqual(topics.map((t) => t.id))
})

test('the published content is valid', () => {
  expect(topics.map((t) => t.slug)).toEqual(['compound-components', 'render-props', 'state-reducer'])
  expect(paths).not.toHaveLength(0)
})
