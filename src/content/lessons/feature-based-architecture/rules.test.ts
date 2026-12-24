// @vitest-environment node
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { ESLint, type Linter } from 'eslint'
import tseslint from 'typescript-eslint'
import { expect, test } from 'vitest'
import rules from './samples/lint-rules'

const samples = resolve('src/content/lessons/feature-based-architecture/samples')
const eslint = new ESLint({
  cwd: samples, overrideConfigFile: true,
  overrideConfig: [{ files: ['**/*.{ts,tsx}'], languageOptions: { parser: tseslint.parser as Linter.Parser, parserOptions: { ecmaFeatures: { jsx: true } } } }, ...rules],
})
/** The lines that the rules report, for code that stands at `path`. */
const lines = async (code: string, path: string) => (await eslint.lintText(code, { filePath: resolve(samples, path) }))[0]!.messages.map((m) => m.line)
const sample = (path: string) => lines(readFileSync(resolve(samples, path), 'utf8'), path)

test('the files of the lesson keep the rules', async () => {
  const results = await eslint.lintFiles(['app/**/*.tsx', 'features/*/*.{ts,tsx}', 'shared/*.ts'])
  expect(results.length).toBeGreaterThan(12)
  expect(results.filter((r) => r.messages.length && !r.filePath.includes('question-'))).toEqual([])
})

test('the questions: one import in each goes past an entry', async () => {
  expect(await sample('features/skippers/question-spot.tsx')).toEqual([4])
  expect(await sample('features/skippers/question-imports.ts')).toEqual([4])
})

test.each([
  ['app/boats/page.tsx', '../../features/boats/price', 1],
  ['app/boats/page.tsx', '@/features/boats/price', 1],
  ['app/boats/page.tsx', '@/features/boats', 0],
  ['app/boats/page.tsx', '@/features/boats/server', 0],
  ['features/skippers/pay.ts', '../boats/server', 0],
  ['features/skippers/pay.ts', '../../app/boats/page', 1],
  ['features/skippers/pay.ts', '../../shared/money', 0],
  ['shared/money.ts', '../features/boats', 1],
  ['shared/money.ts', './dates', 0],
])('in %s, an import of %s gives %i reports', async (path, from, count) => {
  expect(await lines(`import { x } from '${from}'`, path)).toHaveLength(count)
  expect(await lines(`export type { x } from '${from}'`, path)).toHaveLength(count)
})

test('import() is not seen', async () => {
  expect(await lines(`const late = import('../../features/boats/price')`, 'app/boats/page.tsx')).toEqual([])
})
