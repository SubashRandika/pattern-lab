import { afterEach, expect, test } from 'vitest'
import { position, rememberPosition } from './position'

afterEach(() => localStorage.clear())

test('remembers the latest lesson and the place in each one', () => {
  rememberPosition('a', 'concept')
  rememberPosition('b', 'discover')
  rememberPosition('a', 'mistakes')
  expect(position.get()).toEqual({ latest: 'a', sections: { a: 'mistakes', b: 'discover' } })
})
test('ignores a saved section that no longer exists', () => {
  localStorage.setItem('pl-position', JSON.stringify({ latest: 'a', sections: { a: 'deleted' } }))
  expect(position.get()).toEqual({ latest: null, sections: {} })
})
