// @vitest-environment node
import { expect, test } from 'vitest'
import { paths, topics } from '.'

test('the published content is valid', () => {
  expect(topics.map((t) => t.slug)).toEqual(['compound-components', 'render-props', 'state-reducer'])
  expect(paths).not.toHaveLength(0)
})
