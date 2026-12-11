// @vitest-environment node
import { expect, test } from 'vitest'
import { highlight } from './highlight'

test('keeps every character, line by line', async () => {
  const code = "const a = 'x'\n\n// end"
  expect((await highlight(code)).map((line) => line.map((t) => t.text).join(''))).toEqual(["const a = 'x'", '', '// end'])
})
test('colours come from the theme, so they follow dark and light', async () => {
  const colors = (await highlight("const a = 'x' // end")).flat().flatMap((t) => t.color ?? [])
  expect(colors).toContain('var(--code-token-keyword)')
  expect(colors.every((c) => c.startsWith('var(--code-'))).toBe(true)
})
