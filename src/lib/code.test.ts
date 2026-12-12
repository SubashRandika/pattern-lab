import { expect, test } from 'vitest'
import { declaredName, enclosing, plainLines } from './code'

const code = plainLines("import x from 'x'\n\nfunction useTabs() {\n  return 1\n}\n\nexport function Tab() {\n  return (\n    <b />\n  )\n}\nrun()")

test.each([['export function Tab({ id }) {', 'Tab'], ['export default function App() {', 'App'], ['const Ctx = 1', 'Ctx'], ['type TabsState = {', 'TabsState'], ['  const inner = 1', undefined], ['return 1', undefined]])('%s declares %s', (line, name) => {
  expect(declaredName(line)).toBe(name)
})
test.each([[3, 'useTabs'], [4, 'useTabs'], [5, 'useTabs'], [9, 'Tab'], [1, undefined], [12, undefined]])('line %i belongs to %s', (line, name) => {
  expect(enclosing(code, line)?.name).toBe(name)
})
