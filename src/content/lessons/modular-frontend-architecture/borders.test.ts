// @vitest-environment node
import { execFileSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { build as esbuild } from 'esbuild'
import { build as vite } from 'vite'
import { afterAll, describe, expect, test } from 'vitest'
import { findCircle, importsOf } from './samples/borders'
import { changedTogether } from './samples/changes'
import { answer } from './samples/question-circle'

const samples = resolve('src/content/lessons/modular-frontend-architecture/samples')
const folder = mkdtempSync(join(tmpdir(), 'modules-'))
afterAll(() => rmSync(folder, { recursive: true, force: true }))

describe('who imports whom', () => {
  test('no module of the park imports another one', () => {
    const graph = importsOf(join(samples, 'modules'))
    expect(graph).toEqual({ restaurants: [], rides: [], tickets: [] })
    expect(findCircle(graph)).toBeUndefined()
  })
  test('the circle of the mistake is found', () => {
    const graph = importsOf(join(samples, 'mistake-circle'))
    expect(graph).toEqual({ rides: ['tickets'], tickets: ['rides'] })
    expect(findCircle(graph)).toEqual(['rides', 'tickets', 'rides'])
  })
  test('files in deeper folders and the alias count, and other names do not', () => {
    const root = join(folder, 'deep')
    mkdirSync(join(root, 'tickets/parts'), { recursive: true })
    mkdirSync(join(root, 'rides')); mkdirSync(join(root, 'shops'))
    writeFileSync(join(root, 'tickets/parts/a.ts'), `import { x } from '../../rides/lift'`)
    writeFileSync(join(root, 'rides/a.tsx'), `import { x } from '@/modules/shops'`)
    writeFileSync(join(root, 'shops/a.ts'), `import { x } from './tickets-list'\nimport { rides } from 'three'`)
    expect(importsOf(root)).toEqual({ rides: ['shops'], shops: [], tickets: ['rides'] })
  })
  test('one direction is no circle, and the question has one', () => {
    expect(findCircle({ a: ['b', 'c'], b: ['c'], c: [] })).toBeUndefined()
    expect(answer).toBe('payments > receipts > payments')
  })
})

test('what changes together, from a real history', () => {
  const repo = join(folder, 'repo')
  mkdirSync(repo)
  // A repository of its own, which knows nothing of the settings of this computer.
  const git = (...args: string[]) => execFileSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@t.test', '-c', 'commit.gpgsign=false', '-c', 'core.hooksPath=none', ...args], { cwd: repo, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] })
  const commit = (...files: string[]) => {
    for (const file of files) { mkdirSync(join(repo, file, '..'), { recursive: true }); writeFileSync(join(repo, file), String(Math.random())) }
    git('add', '.'); git('commit', '-m', 'commit rides and tickets')
  }
  git('init')
  commit('src/modules/tickets/guest.ts', 'src/modules/tickets/index.ts')
  commit('src/modules/tickets/index.ts', 'src/modules/rides/index.tsx')
  commit('src/modules/tickets/guest.ts', 'src/modules/rides/a/b.ts', 'src/modules/shops/a.ts', 'src/app/app.tsx')
  expect(changedTogether(git('log', '-200', '--name-only', '--format=commit%n'))).toEqual({ 'rides + tickets': 2, 'rides + shops': 1, 'shops + tickets': 1 })
})

describe('two modules that import each other', () => {
  const entry = (first: string, second: string) => `import * as a from './${first}'\nimport * as b from './${second}'\nconsole.log({ ...a, ...b }.sign)`
  const dir = join(samples, 'mistake-circle').replaceAll('\\', '/')
  const run = (code: string, name: string) => { const file = join(folder, `${name}.mjs`); writeFileSync(file, code); return execFileSync(process.execPath, [file], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim() }

  test.each([['tickets', 'rides', 'undefined'], ['rides', 'tickets', '9:00']])('built with %s first: the sign says %s … %s', async (first, second, time) => {
    const { outputFiles } = await esbuild({ stdin: { contents: entry(first, second), resolveDir: dir }, bundle: true, write: false, format: 'esm' })
    expect(run(outputFiles[0]!.text, `esbuild-${first}`)).toBe(`The rides open at ${time}`)
    const input = join(folder, `${first}.ts`)
    writeFileSync(input, entry(first, second).replaceAll('./', `${dir}/`))
    const out = await vite({ configFile: false, root: folder, logLevel: 'silent', build: { write: false, lib: { entry: input, formats: ['es'], fileName: 'x' } } })
    const [{ output }] = out as unknown as [{ output: { code: string }[] }]
    expect(run(output[0]!.code, `vite-${first}`)).toBe(`The rides open at ${time}`)
  })

  test('as plain modules, the bad order is an error', () => {
    writeFileSync(join(folder, 'package.json'), '{"type":"module"}')
    writeFileSync(join(folder, 't.js'), `import { liftCount } from './r.js'\nexport const opensAt = '9:00'\nexport const poster = () => liftCount`)
    writeFileSync(join(folder, 'r.js'), `import { opensAt } from './t.js'\nexport const liftCount = 8\nexport const sign = 'The rides open at ' + opensAt`)
    expect(() => run(`import './t.js'`, 'plain')).toThrow("Cannot access 'opensAt' before initialization")
    expect(run(`import { sign } from './r.js'\nconsole.log(sign)`, 'plain-2')).toBe('The rides open at 9:00')
  })
})
