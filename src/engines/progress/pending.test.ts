import { afterEach, expect, test, vi } from 'vitest'
import { opened, scored } from '@/test/evidence'
import { localPending } from './pending'

afterEach(() => localStorage.clear())

test('keeps records until they are removed', () => {
  const [a, b] = [opened(), scored(50)]
  localPending.add(a)
  localPending.add(b)
  expect(localPending.read()).toEqual(expect.arrayContaining([a, b]))
  localPending.remove([a])
  expect(localPending.read()).toEqual([b])
})
test('ignores damaged records and other settings', () => {
  localStorage.setItem('pl-theme', 'light')
  localStorage.setItem('pl-pending:x', 'not json')
  localStorage.setItem('pl-pending:y', '{"id":"y"}')
  expect(localPending.read()).toEqual([])
})
test('does nothing when storage is blocked', () => {
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('blocked') })
  expect(() => localPending.add(opened())).not.toThrow()
})
