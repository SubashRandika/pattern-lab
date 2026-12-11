// @vitest-environment node
import { describe, expect, test } from 'vitest'
import { compileFile, compileProject } from './compile'

const run = (code: string, guard: () => void = () => {}) => {
  const record = { exports: {} as Record<string, unknown> }
  new Function('require', 'module', 'exports', '__guard', code)(() => ({ jsx: () => null, jsxs: () => null, jsxDEV: () => null, Fragment: 'f' }), record, record.exports, guard)
  return record.exports
}

describe('compiling one file', () => {
  test('removes types and turns JSX and imports into plain JavaScript', () => {
    const result = compileFile('a.tsx', "import { useState } from 'react'\ntype P = { n: number }\nexport const double = ({ n }: P): number => n * 2\nexport const el = <b>{double({ n: 2 })}</b>")
    expect(result.ok).toBe(true)
    if (!result.ok) return
    expect(result.code).not.toMatch(/: number|type P|<b>/)
    expect((run(result.code).double as (p: { n: number }) => number)({ n: 4 })).toBe(8)
  })
  test('keeps line numbers, so errors point at the learner’s line', () => {
    const result = compileFile('a.tsx', "import { a } from './b'\n\ntype T = string\n\nexport const x: T = 'line five'\nthrow new Error('line six')")
    if (!result.ok) throw new Error('should compile')
    expect(result.code.split('\n').findIndex((line) => line.includes("'line six'"))).toBe(5)
  })
  test('reports a syntax error with its line and column', () => {
    expect(compileFile('tabs.tsx', 'const a = 1\nconst b = <div>\nconst c = 3')).toMatchObject({ ok: false, error: { file: 'tabs.tsx', line: expect.any(Number), message: expect.any(String) } })
    const plain = compileFile('tabs.tsx', 'const = 1')
    expect(!plain.ok && plain.error.message).toBe('Unexpected token')
    const result = compileFile('tabs.tsx', 'const a = 1\nconst b = (1 +\n')
    expect(result.ok || result.error.line).toBeGreaterThanOrEqual(2)
  })
  test.each([
    ['while', 'while (true) {}'],
    ['for', 'for (;;) {}'],
    ['for without braces', 'for (;;) x++'],
    ['do while', 'do {} while (true)'],
    ['for of', 'for (const a of b) {}'],
    ['for in', 'for (const a in b) {}'],
    ['nested', 'while (a) { while (b) {} }'],
  ])('guards a %s loop', (_, loop) => {
    const result = compileFile('a.ts', `let x = 0; const a = true, b = [1];\n${loop}`)
    if (!result.ok) throw new Error(result.error.message)
    const loops = loop.match(/while|for/g)!.length
    expect(result.code.match(/__guard\(\)/g)).toHaveLength(loops)
  })
  test('a guard stops an endless loop', () => {
    const result = compileFile('a.ts', 'while (true) {}')
    if (!result.ok) throw new Error('should compile')
    let calls = 0
    expect(() => run(result.code, () => { if (++calls > 1000) throw new Error('stopped') })).toThrow('stopped')
  })
  test('a loop in a string is left alone', () => {
    const result = compileFile('a.ts', "const s = 'while (true) {}'")
    expect(result.ok && result.code).not.toContain('__guard')
  })
})

describe('compiling a project', () => {
  test('compiles every file', () => {
    const result = compileProject({ 'a.tsx': 'export const a = 1', 'b.ts': 'export const b = 2' })
    expect(result.ok && Object.keys(result.files)).toEqual(['a.tsx', 'b.ts'])
  })
  test('stops at the first broken file and names it', () => {
    expect(compileProject({ 'a.tsx': 'export const a = 1', 'b.ts': 'export const = 2' })).toMatchObject({ ok: false, error: { file: 'b.ts' } })
  })
})
