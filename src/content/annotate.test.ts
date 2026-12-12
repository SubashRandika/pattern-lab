import { expect, test } from 'vitest'
import { plainLines } from '@/lib/code'
import { annotate } from './annotate'

const cast = { square: ['Tabs'], circle: ['Tab'], ring: ['TabsContext', 'context'], bar: ['<input>'] }
const marked = (code: string) => annotate(plainLines(code), cast).flat().filter((p) => p.shape).map((p) => [p.text, p.shape])

test('marks each part by its own name', () => {
  expect(marked('<Tabs><Tab id="a" /></Tabs>')).toEqual([['Tabs', 'square'], ['Tab', 'circle'], ['Tabs', 'square']])
})
test('leaves longer names alone', () => expect(marked('type TabsState = { useTab: TabList; $Tab: 1 }')).toEqual([]))
test('leaves strings and comments alone', () => {
  const lines = [[{ text: "'Tab inside Tabs'", color: 'var(--code-token-string)' }, { text: '// Tab', color: 'var(--code-token-comment)' }]]
  expect(annotate(lines, cast)).toEqual(lines)
})
test('keeps the colour and the text', () => {
  const [line] = annotate([[{ text: ' Tab(', color: 'var(--blue)' }]], cast)
  expect(line).toEqual([{ text: ' ', color: 'var(--blue)' }, { text: 'Tab', color: 'var(--blue)', shape: 'circle' }, { text: '(', color: 'var(--blue)' }])
})
test('knows where a part is defined, and where it is only used', () => {
  const declared = (code: string) => annotate(plainLines(code), cast).flat().filter((p) => p.declares).map((p) => p.text)
  expect(declared('export function Tab({ a }: Tab) {')).toEqual(['Tab'])
  expect(declared('const TabsContext = createContext(null)')).toEqual(['TabsContext'])
  expect(declared('  return <Tab />')).toEqual([])
})
