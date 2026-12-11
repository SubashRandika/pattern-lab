import { afterEach, expect, test, vi } from 'vitest'
import { createSetting } from './local-setting'

const isList = (v: unknown): v is string[] => Array.isArray(v) && v.every((x) => typeof x === 'string')
const make = () => createSetting<string[]>('pl-test', [], isList)
afterEach(() => localStorage.clear())

test('uses the fallback when nothing is saved', () => expect(make().get()).toEqual([]))
test('a saved value is read back by a new visit', () => {
  make().set(['a'])
  expect(make().get()).toEqual(['a'])
})
test.each([['broken JSON', '{oops'], ['the wrong shape', '{"a":1}'], ['null', 'null']])('ignores %s', (_, raw) => {
  localStorage.setItem('pl-test', raw)
  expect(make().get()).toEqual([])
})
test('returns the same object until something changes', () => {
  make().set(['a'])
  const setting = make()
  expect(setting.get()).toBe(setting.get())
})
test('tells listeners about a change, until they leave', () => {
  const setting = make()
  const listener = vi.fn()
  const leave = setting.subscribe(listener)
  setting.set(['a'])
  leave()
  setting.set(['b'])
  expect(listener).toHaveBeenCalledTimes(1)
})
test('notices a change made in another tab', () => {
  const setting = make()
  const listener = vi.fn()
  setting.subscribe(listener)
  localStorage.setItem('pl-test', '["other"]')
  window.dispatchEvent(new StorageEvent('storage', { key: 'pl-test' }))
  expect(listener).toHaveBeenCalled()
  expect(setting.get()).toEqual(['other'])
})
test('lasts for the visit when storage is blocked', () => {
  vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => { throw new Error('blocked') })
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('blocked') })
  const setting = make()
  expect(setting.get()).toEqual([])
  setting.set(['a'])
  expect(setting.get()).toEqual(['a'])
})
test('a save that does not fit still lasts for the visit', () => {
  localStorage.setItem('pl-test', '["old"]')
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('full') })
  const setting = make()
  setting.set(['new'])
  expect(setting.get()).toEqual(['new'])
})
