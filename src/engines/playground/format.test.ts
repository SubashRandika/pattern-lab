import { createElement } from 'react'
import { describe, expect, test } from 'vitest'
import { findLocation, formatArgs, formatValue } from './format'

describe('formatting console values like a browser', () => {
  test.each<[unknown, string]>([
    ['text', '"text"'], [3, '3'], [true, 'true'], [null, 'null'], [undefined, 'undefined'], [10n, '10n'],
    [[1, 'a'], '[1, "a"]'], [{ a: 1, b: { c: [] } }, '{a: 1, b: {c: []}}'],
    [function save() {}, 'ƒ save()'], [() => 1, 'ƒ ()'],
    [new Error('Broke'), 'Error: Broke'], [new Map([['a', 1]]), 'Map(1) {"a" => 1}'], [new Set([1]), 'Set(1) {1}'],
    [Symbol('id'), 'Symbol(id)'], [new Date('2026-01-02T03:04:05.000Z'), '2026-01-02T03:04:05.000Z'],
  ])('%s', (value, text) => expect(formatValue(value)).toBe(text))
  test('React elements look like JSX', () => expect(formatValue(createElement(function Tabs() { return null }, null))).toBe('<Tabs />'))
  test('DOM elements show their tag', () => expect(formatValue(document.createElement('button'))).toBe('<button>'))
  test('a loop in the data does not hang', () => {
    const a: Record<string, unknown> = {}
    a.self = a
    expect(formatValue(a)).toBe('{self: [Circular]}')
  })
  test('deep and long values are shortened', () => {
    expect(formatValue({ a: { b: { c: { d: { e: 1 } } } } })).toBe('{a: {b: {c: {…}}}}')
    expect(formatValue(Array.from({ length: 30 }, (_, i) => i))).toMatch(/27, 28, 29\]$|… 10 more\]$/)
  })
  test('top-level text is shown without quotes, and %s is filled in', () => {
    expect(formatArgs(['Clicked', 2, 'times'])).toBe('Clicked 2 times')
    expect(formatArgs(['Hello %s, you are %d', 'Ada', 36, 'extra'])).toBe('Hello Ada, you are 36 extra')
  })
})

describe('finding where an error happened', () => {
  const files = ['tabs.tsx', 'use-toggle.ts']
  test.each([
    ['Chrome', 'Error: boom\n    at Tab (tabs.tsx:12:9)\n    at renderWithHooks (sandbox.html:1:2)', { file: 'tabs.tsx', line: 12, column: 9 }],
    ['Firefox', 'Tab@tabs.tsx:12:9\nrenderWithHooks@sandbox.html:1:2', { file: 'tabs.tsx', line: 12, column: 9 }],
    ['a nested file', 'Error\n    at toggleReducer (use-toggle.ts:4:3)', { file: 'use-toggle.ts', line: 4, column: 3 }],
    ['the first line, which has a wrapper in front', 'Error\n    at tabs.tsx:1:60', { file: 'tabs.tsx', line: 1, column: 10 }],
  ])('%s', (_, stack, where) => expect(findLocation(stack, files, 50)).toEqual(where))
  test('nothing when the error is not in the learner’s code', () => expect(findLocation('Error\n    at react.js:1:1', files, 50)).toBeNull())
})
