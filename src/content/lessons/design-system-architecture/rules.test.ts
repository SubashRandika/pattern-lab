// @vitest-environment node
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { ESLint, type Linter } from 'eslint'
import tseslint from 'typescript-eslint'
import { expect, test } from 'vitest'
import rules from './samples/lint-rules'

const samples = resolve('src/content/lessons/design-system-architecture/samples')
const eslint = new ESLint({
  cwd: samples, overrideConfigFile: true,
  overrideConfig: [{ files: ['**/*.{ts,tsx}'], languageOptions: { parser: tseslint.parser as Linter.Parser, parserOptions: { ecmaFeatures: { jsx: true } } } }, ...rules],
})
const check = async (code: string, path = 'offices/weddings/page.tsx') => (await eslint.lintText(code, { filePath: resolve(samples, path) }))[0]!.messages.map((m) => `${m.line} ${m.severity === 2 ? 'error' : 'warning'}: ${m.message}`)
const sample = (path: string) => check(readFileSync(resolve(samples, path), 'utf8'), path)

test('each office: what is left to do', async () => {
  const results = await eslint.lintFiles(['offices/**/*.{ts,tsx}'])
  const count = new Map<string, number>()
  for (const r of results) {
    const office = r.filePath.replaceAll('\\', '/').split('/offices/')[1]!.split('/')[0]!
    count.set(office, (count.get(office) ?? 0) + r.messages.length)
  }
  expect(Object.fromEntries(count)).toEqual({ parking: 1, passports: 0, weddings: 2 })
})

test('the first page of the parking office: the colour is found, and the text field for a date is not', async () => {
  expect(await sample('offices/parking/permit-page-1.tsx')).toEqual(['11 error: Use a token, such as var(--notice-text).'])
})

test('the question: a colour and the old field', async () => {
  expect(await sample('offices/weddings/question-rules.tsx')).toEqual([expect.stringMatching(/^1 warning: .*Use DateField\. The old one leaves/), expect.stringMatching(/^3 error: Use a token/)])
})

test('the system must not know an office', async () => {
  expect(await sample('system/question-spot.tsx')).toEqual([expect.stringMatching(/^3 error: .*does not know any office/)])
  for (const file of ['index.ts', 'date-field.tsx', 'notice.tsx', 'old-date-field.tsx', 'catalogue.ts']) expect(await sample(`system/${file}`), file).toEqual([])
})

test.each([
  ["const a = '#ff0000'", 1], ["const a = '1px solid #abc'", 1], ['const a = <input type="date" />', 1],
  ["const a = 'rgb(1 2 3)'", 0], ["const a = 'gold'", 0], ['const a = <input type={kind} />', 0], ["const a = '/help#fade'", 0], ['const a = `1px solid #abc`', 0],
  ['const a = <a href="#cafe">Our café</a>', 1],
])('%s gives %i reports', async (code, count) => {
  expect(await check(code)).toHaveLength(count)
})

test('the page that the rules do not see', async () => {
  expect(await sample('offices/parking/mistake-silent-wrong.tsx')).toEqual([])
  expect(await sample('offices/parking/mistake-silent-right.tsx')).toEqual([])
})
