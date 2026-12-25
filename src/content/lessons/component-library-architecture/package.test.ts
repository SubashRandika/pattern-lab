// @vitest-environment node
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { join, resolve } from 'node:path'
import { build, type BuildOptions } from 'esbuild'
import ts from 'typescript'
import { build as viteBuild, type Rollup } from 'vite'
import { afterAll, beforeAll, describe, expect, test, vi } from 'vitest'
import { options as buildOne } from './samples/build-1'
import { options as buildTwo } from './samples/build-2'
import { packageJson as openPackage } from './samples/mistake-open-wrong'
import { packageJson as closedPackage } from './samples/mistake-open-right'
import { options as oneFile } from './samples/mistake-one-file-wrong'
import { packageJson } from './samples/package-json'
import { packageJson as recapPackage } from './samples/recap'
import { tsconfig } from './samples/tsconfig-json'

// Each test builds the package, puts it into the node_modules of a small app, and bundles the app: as real ones do.
const samples = resolve('src/content/lessons/component-library-architecture/samples')
const cache = resolve('node_modules/.cache')
vi.setConfig({ testTimeout: 60_000, hookTimeout: 60_000 })
let root = ''
beforeAll(() => { mkdirSync(cache, { recursive: true }); root = mkdtempSync(join(cache, 'library-')) })
afterAll(() => rmSync(root, { recursive: true, force: true }))

let count = 0
type App = { dir: string; ui: string }
/** An app with an empty place for the package, which holds its sources. */
function newApp(json: object = packageJson, pickup?: string): App {
  const dir = join(root, `app-${++count}`)
  const ui = join(dir, 'node_modules/@corner/ui')
  cpSync(join(samples, 'ui/src'), join(ui, 'src'), { recursive: true })
  if (pickup) cpSync(join(samples, pickup), join(ui, 'src/pickup-field.tsx'))
  writeFileSync(join(ui, 'package.json'), JSON.stringify({ ...json, version: `2.0.${count}` })) // TypeScript takes two packages with the same name and version for one.
  return { dir, ui }
}
const byEsbuild = async (app: App, options: BuildOptions) => { await build({ ...options, absWorkingDir: app.ui, define: { 'process.env.NODE_ENV': '"production"' } }); return app }
/** Runs tsc over the sources, as the lesson's tsconfig says, and gives its errors. */
function tsc(app: App) {
  const { options, errors, fileNames } = ts.parseJsonConfigFileContent({ ...tsconfig, compilerOptions: { ...tsconfig.compilerOptions, types: [] } }, ts.sys, app.ui)
  const program = ts.createProgram(fileNames, options)
  program.emit()
  return [...errors, ...ts.getPreEmitDiagnostics(program)].map((d) => ts.flattenDiagnosticMessageText(d.messageText, ' '))
}
const built = new Map<string | undefined, string>()
/** An app with the package as the lesson builds it. The same sources are built only once. */
function byTsc(json?: object, pickup?: string) {
  const app = newApp(json, pickup)
  const before = built.get(pickup)
  if (before) cpSync(before, join(app.ui, 'dist'), { recursive: true })
  else {
    expect(tsc(app)).toEqual([])
    built.set(pickup, join(app.ui, 'dist'))
  }
  return app
}
/** Puts a sample into the app, bundles it for Node, and runs it. */
async function run(app: App, code: string) {
  const [entry, outfile] = [join(app.dir, 'entry.tsx'), join(app.dir, `out-${++count}.cjs`)]
  writeFileSync(entry, code)
  await build({ entryPoints: [entry], outfile, bundle: true, platform: 'node', format: 'cjs', jsx: 'automatic', logLevel: 'silent', define: { 'process.env.NODE_ENV': '"production"' } })
  return createRequire(import.meta.url)(outfile) as { html?: string }
}
const sample = (name: string) => readFileSync(join(samples, name), 'utf8')
const show = async (app: App, name: string, component: string) => (await run(app, `import { renderToString } from 'react-dom/server'\n${sample(name)}\nexport const html = renderToString(<${component} />)`)).html
/** What TypeScript says about each page, given as its code and the app it stands in. */
function typeErrors(pages: { app: App; code: string }[]) {
  const files = pages.map(({ app, code }) => {
    const file = join(app.dir, `page-${++count}.tsx`)
    writeFileSync(file, code)
    return file
  })
  const program = ts.createProgram(files, { strict: true, noEmit: true, jsx: ts.JsxEmit.ReactJSX, module: ts.ModuleKind.ESNext, moduleResolution: ts.ModuleResolutionKind.Bundler, target: ts.ScriptTarget.ES2022, types: [], skipLibCheck: true })
  return files.map((file) => ts.getPreEmitDiagnostics(program, program.getSourceFile(file)).map((d) => `${d.file!.getLineAndCharacterOfPosition(d.start!).line + 1}: ${ts.flattenDiagnosticMessageText(d.messageText, ' ')}`))
}

describe('the problem', () => {
  test('1: with React inside the package, the first hook fails', async () => {
    const app = await byEsbuild(newApp(), buildOne)
    await expect(show(app, 'till-app.tsx', 'TillApp')).rejects.toThrow(/reading 'use/)
  })
  test('2: with a copy of the context in each entry, the price is in euros, and nothing fails', async () => {
    const app = await byEsbuild(newApp(), buildTwo)
    expect(await show(app, 'shop-page.tsx', 'ShopPage')).toContain('4.50 EUR')
    expect(await show(app, 'till-app.tsx', 'TillApp')).toContain('Tablets: 1')
  })
})

describe('the package as the lesson builds it', () => {
  let app: App
  beforeAll(() => { app = byTsc() })
  test('both apps work, and the check passes', async () => {
    expect(await show(app, 'till-app.tsx', 'TillApp')).toBe('<b>4.50 CHF</b><button>Tablets: 1</button>')
    expect(await show(app, 'shop-page.tsx', 'ShopPage')).toContain('4.50 CHF')
    await expect(run(app, sample('check-package.tsx'))).resolves.toBeDefined()
  })
  test('it has a file for each source, with its types, and keeps the line for the client', () => {
    for (const name of ['index', 'region', 'price-tag', 'dose-counter', 'pickup-field', 'stock-chart']) for (const end of ['.js', '.d.ts']) expect(existsSync(join(app.ui, 'dist', name + end)), name + end).toBe(true)
    expect(readFileSync(join(app.ui, 'dist/price-tag.js'), 'utf8')).toMatch(/^(\/\/.*\n)*'use client'/)
    expect(readFileSync(join(app.ui, 'dist/pickup-field.js'), 'utf8')).not.toContain('use client')
  })
  test('pages get the types, and the staff page has no error', () => {
    expect(typeErrors([{ app, code: sample('staff-page.tsx') }, { app, code: sample('till-app.tsx') }])).toEqual([[], []])
  })
  test('the question: the file past the entries is not found', async () => {
    await expect(run(app, sample('question-import.ts'))).rejects.toThrow('@corner/ui/dist/region.js')
  })
  test('without the ending .js in an import, tsc stops', () => {
    const other = newApp()
    writeFileSync(join(other.ui, 'src/index.ts'), "export { PriceTag } from './price-tag'")
    expect(tsc(other)).toEqual([expect.stringContaining('explicit file extensions')])
  })
})

test('the check of the package finds both faults', async () => {
  await expect(byEsbuild(newApp(), buildOne).then((app) => run(app, sample('check-package.tsx')))).rejects.toThrow(/reading 'use/)
  await expect(byEsbuild(newApp(), buildTwo).then((app) => run(app, sample('check-package.tsx')))).rejects.toThrow('PriceTag missed the region')
})

test('the test page that imports the sources shows francs, whatever the build does', async () => {
  const app = await byEsbuild(newApp(), buildTwo)
  const page = sample('ui/mistake-source-wrong.tsx').replaceAll("'./src/", "'./node_modules/@corner/ui/src/")
  expect((await run(app, `import { renderToString } from 'react-dom/server'\n${page}\nexport const html = renderToString(<TestPage />)`)).html).toBe('<b>4.50 CHF</b>')
  expect(await show(app, 'mistake-source-right.tsx', 'TestPage')).toBe('<b>4.50 EUR</b>')
})

test('one file: the line for the client is gone', async () => {
  const app = await byEsbuild(newApp(), oneFile)
  expect(readFileSync(join(app.ui, 'dist/index.js'), 'utf8')).not.toContain('use client')
  expect((await run(app, `import { renderToString } from 'react-dom/server'\nimport { DoseCounter } from '@corner/ui'\nexport const html = renderToString(<DoseCounter />)`)).html).toContain('Tablets: 1')
})

test('a second React, installed inside the package, also makes the first hook fail', async () => {
  const app = byTsc()
  cpSync(resolve('node_modules/react'), join(app.ui, 'node_modules/react'), { recursive: true })
  await expect(show(app, 'till-app.tsx', 'TillApp')).rejects.toThrow(/reading 'use/)
})

describe('entries', () => {
  const deep = `import { useRegion } from '@corner/ui/dist/region.js'\nexport const found = typeof useRegion`
  test('without exports, a page reaches any file, and with it, none past the entries', async () => {
    expect(await run(byTsc(openPackage), deep)).toMatchObject({ found: 'function' })
    await expect(run(byTsc(closedPackage), deep)).rejects.toThrow('Could not resolve')
  })
  test('the package of the recap works too', async () => {
    expect(await show(byTsc(recapPackage), 'shop-page.tsx', 'ShopPage')).toContain('4.50 CHF')
  })
})

describe('what an app downloads', () => {
  const page = `import { PriceTag } from '@corner/ui'\nconsole.log(PriceTag)`
  async function bundles(app: App) {
    const entry = join(app.dir, 'small.tsx')
    writeFileSync(entry, page)
    const one = await build({ entryPoints: [entry], bundle: true, write: false, format: 'esm', external: ['react'] })
    const two = await viteBuild({ root: app.dir, configFile: false, logLevel: 'silent', build: { write: false, minify: false, rollupOptions: { input: entry } } }) as Rollup.RollupOutput
    return [one.outputFiles[0]!.text, two.output.map((o) => (o.type === 'chunk' ? o.code : '')).join('')].map((code) => ({ price: code.includes('CHF'), chart: code.includes('Mon Tue') }))
  }
  test('with sideEffects: false, the chart stays out, in esbuild and Vite', async () => {
    expect(await bundles(byTsc())).toEqual([{ price: true, chart: false }, { price: true, chart: false }])
  })
  test('without it, the chart comes along', async () => {
    const { sideEffects, ...rest } = packageJson
    expect(sideEffects).toBe(false)
    expect(await bundles(byTsc(rest))).toEqual([{ price: true, chart: true }, { price: true, chart: true }])
  })
})

describe('what a release may change', () => {
  test('without types, a place that the staff page does not know gives undefined minutes', async () => {
    const { html } = await run(byTsc(), `${sample('staff-page.tsx')}\nexport let html = ''\nStaffPage({ plan: (minutes) => { html = String(minutes) } }).props.onChoose('locker')`)
    expect(html).toBe('undefined')
  })
  test('a new value in a callback breaks the staff page, and a new prop does not', () => {
    const code = sample('staff-page.tsx')
    const [wrong, right] = typeErrors(['mistake-added-wrong.tsx', 'mistake-added-right.tsx'].map((pickup) => ({ app: byTsc(packageJson, pickup), code })))
    expect(wrong).toEqual([expect.stringMatching(/^9: .*locker/)])
    expect(right).toEqual([])
  })
  test('what goes in, and what comes out', () => {
    const code = `import { Field } from '@corner/ui'
import type { ComponentProps } from 'react'
const icons: Record<NonNullable<ComponentProps<typeof Field>['tone']>, string> = { calm: 'o', loud: '!' }
export const all = <Field tone="calm" onChoose={(place: 'counter' | 'courier') => icons[place === 'counter' ? 'calm' : 'loud']} />`
    const changes = {
      nothing: { tone: "'calm' | 'loud'", out: "'counter' | 'courier'", more: '' },
      'a new prop that can be left out': { tone: "'calm' | 'loud'", out: "'counter' | 'courier'", more: 'hint?: string' },
      'fewer values that come out': { tone: "'calm' | 'loud'", out: "'counter'", more: '' },
      'a new value that goes in': { tone: "'calm' | 'loud' | 'new'", out: "'counter' | 'courier'", more: '' },
      'a new value that comes out': { tone: "'calm' | 'loud'", out: "'counter' | 'courier' | 'locker'", more: '' },
      'fewer values that go in': { tone: "'loud'", out: "'counter' | 'courier'", more: '' },
      'a new prop that is required': { tone: "'calm' | 'loud'", out: "'counter' | 'courier'", more: 'hint: string' },
    }
    const errors = typeErrors(Object.values(changes).map(({ tone, out, more }) => {
      const app = newApp()
      mkdirSync(join(app.ui, 'dist'))
      writeFileSync(join(app.ui, 'dist/index.d.ts'), `export declare function Field(props: { tone?: ${tone}; onChoose: (place: ${out}) => void; ${more} }): null`)
      return { app, code }
    }))
    expect(Object.keys(changes).filter((_, i) => errors[i]!.length === 0)).toEqual(['nothing', 'a new prop that can be left out', 'fewer values that come out'])
  })
})
