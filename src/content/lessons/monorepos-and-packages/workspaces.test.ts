// @vitest-environment node
import { exec, spawnSync } from 'node:child_process'
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { build as esbuild } from 'esbuild'
import { build as vite } from 'vite'
import { afterAll, beforeAll, describe, expect, test, vi } from 'vitest'
import { shopPackage } from './samples/apps/shop/package-json'
import { root as orderRight } from './samples/mistake-order-right'
import { root as orderWrong } from './samples/mistake-order-wrong'
import { shopPackage as unnamed } from './samples/mistake-unnamed-wrong'
import * as versionRight from './samples/mistake-version-right'
import * as versionWrong from './samples/mistake-version-wrong'
import { winePackage } from './samples/packages/wine/package-json'
import * as question from './samples/question-spot'
import { root as rootPackage } from './samples/root-package'
import * as tsconfigs from './samples/tsconfigs'

// Real repositories, made by npm in a temporary folder. npm is offline, and its registry is an address where nobody answers:
// the names in this lesson are invented, and must never be asked for on the public registry.
vi.setConfig({ testTimeout: 180_000, hookTimeout: 180_000 })
const samples = resolve('src/content/lessons/monorepos-and-packages/samples')
const base = mkdtempSync(join(tmpdir(), 'hillside-'))
afterAll(() => rmSync(base, { recursive: true, force: true, maxRetries: 5 }))
// The npm that started this test tells its children who it is. The npm inside must not hear it.
const ours = Object.fromEntries(Object.entries(process.env).filter(([name]) => !/^npm_/i.test(name))) as NodeJS.ProcessEnv
const env = { ...ours, npm_config_offline: 'true', npm_config_registry: 'http://127.0.0.1:9', npm_config_audit: 'false', npm_config_fund: 'false', npm_config_update_notifier: 'false' }

/** Runs npm, and gives all that it prints. */
const npm = (cwd: string, args: string) => new Promise<{ ok: boolean; text: string }>((done) => {
  exec(`npm ${args}`, { cwd, env, encoding: 'utf8' }, (error, stdout, stderr) => done({ ok: !error, text: stdout + stderr }))
})
const node = (cwd: string, file: string) => { const { stdout, stderr } = spawnSync(process.execPath, [file], { cwd, encoding: 'utf8' }); return (stdout + stderr).trim() }
function write(file: string, content: object | string) {
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, typeof content === 'string' ? content : JSON.stringify(content))
}
const tiny = (version: 1 | 2) => `file:${join(base, `tiny-dates-${version}.0.0.tgz`).replaceAll('\\', '/')}`

let count = 0
/** A repository with the given package.json files. The key is the folder, and '.' is the top. */
function repo(files: Record<string, object>) {
  const dir = join(base, `repo-${++count}`)
  cpSync(join(samples, 'packages/wine/src'), join(dir, 'packages/wine/src'), { recursive: true })
  for (const [folder, json] of Object.entries(files)) write(join(dir, folder, 'package.json'), json)
  return dir
}
/** The same package, with `tiny-dates` from a file, because npm is offline. */
const withTiny = <T extends { dependencies: object }>(json: T, version: 1 | 2 = 1) => ({ ...json, type: 'module', dependencies: { ...json.dependencies, 'tiny-dates': tiny(version) } })
const says = { scripts: { build: 'node -p process.env.npm_package_name' } }

beforeAll(async () => {
  for (const version of [1, 2] as const) {
    const dir = join(base, `tiny-${version}`)
    write(join(dir, 'package.json'), { name: 'tiny-dates', version: `${version}.0.0`, type: 'module', exports: './index.js' })
    write(join(dir, 'index.js'), `export const version = ${version}\nexport const weekday = () => 'Monday'`)
    expect((await npm(base, `pack ./tiny-${version}`)).ok).toBe(true)
  }
})

describe('the repository of the lesson', () => {
  let dir = ''
  const tsc = (...more: string[]) => { const { stdout } = spawnSync(process.execPath, [resolve('node_modules/typescript/bin/tsc'), '-b', '--verbose', '--pretty', 'false', ...more], { cwd: dir, encoding: 'utf8' }); return stdout }
  beforeAll(async () => {
    dir = repo({ '.': rootPackage, 'packages/wine': winePackage, 'apps/shop': withTiny(shopPackage) })
    write(join(dir, 'tsconfig.json'), tsconfigs.root)
    write(join(dir, 'packages/wine/tsconfig.json'), tsconfigs.wine)
    write(join(dir, 'apps/shop/tsconfig.json'), tsconfigs.shop)
    write(join(dir, 'apps/shop/src/six.ts'), readFileSync(join(samples, 'apps/shop/src/mistake-inside-right.ts'), 'utf8') + '\nconsole.log(sixRieslings.toFixed(2))\n')
    expect(await npm(dir, 'install')).toMatchObject({ ok: true })
  })
  const bundled = async () => {
    const outfile = join(dir, `out-${++count}.mjs`)
    await esbuild({ entryPoints: [join(dir, 'apps/shop/src/six.ts')], outfile, bundle: true, format: 'esm' })
    return node(dir, outfile)
  }

  test('there is one lock file, and the package is a link', async () => {
    expect(existsSync(join(dir, 'package-lock.json'))).toBe(true)
    expect(existsSync(join(dir, 'apps/shop/package-lock.json'))).toBe(false)
    expect(readFileSync(join(dir, 'node_modules/@hillside/wine/src/index.ts'), 'utf8')).toContain('priceOf')
    expect(JSON.parse(readFileSync(join(dir, 'package-lock.json'), 'utf8')).packages['node_modules/@hillside/wine']).toEqual({ resolved: 'packages/wine', link: true })
  })
  test('tsc -b takes the package first, does nothing the second time, and finds a change that breaks the shop', async () => {
    const first = tsc()
    expect(first).not.toContain('error TS')
    expect(first.indexOf("Building project '" + join(dir, 'packages/wine').replaceAll('\\', '/'))).toBeGreaterThan(-1)
    expect(first.indexOf('packages/wine/tsconfig.json\'...')).toBeLessThan(first.indexOf('apps/shop/tsconfig.json\'...'))
    expect(tsc()).not.toContain('Building project')
    const file = join(dir, 'packages/wine/src/price.ts')
    const before = readFileSync(file, 'utf8')
    write(file, before.replace('bottle: Bottle, count: number)', 'bottle: Bottle, count: number, year: number)').replace('discount(count)\n}', 'discount(count) * (year > 2000 ? 1 : 2)\n}'))
    expect(tsc()).toMatch(/apps.shop.src.six\.ts\(3,\d+\): error TS2554: Expected 3 arguments, but got 2/)
    write(file, before)
  })
  test('esbuild and Vite read the sources, and a change is there at once', async () => {
    expect(await bundled()).toBe('64.80')
    const file = join(dir, 'packages/wine/src/price.ts')
    const before = readFileSync(file, 'utf8')
    write(file, before.replace('0.9', '0.5'))
    expect(await bundled()).toBe('36.00')
    const out = await vite({ configFile: false, root: join(dir, 'apps/shop'), logLevel: 'silent', build: { write: false, lib: { entry: 'src/six.ts', formats: ['es'], fileName: 'x' } } })
    const [{ output }] = out as unknown as [{ output: { code: string }[] }]
    write(join(dir, 'vite.mjs'), output[0]!.code)
    expect(node(dir, 'vite.mjs')).toBe('36.00')
    write(file, before)
  })
  test('the components of the shop show what the lesson says', async () => {
    for (const file of ['cart.tsx', 'opening.tsx']) cpSync(join(samples, 'apps/shop/src', file), join(dir, 'apps/shop/src', file))
    const riesling = `bottle={{ name: 'Riesling', euros: 12 }}`
    write(join(dir, 'apps/shop/src/show.tsx'), `import { renderToString } from 'react-dom/server'
      import { CartLine } from './cart'
      import { Opening } from './opening'
      const show = (part) => console.log(renderToString(part).replace(/<!-- -->|<[^>]*>/g, ''))
      show(<CartLine ${riesling} count={5} />); show(<CartLine ${riesling} count={6} />); show(<Opening today={new Date()} />)`)
    const outfile = join(dir, 'show.cjs')
    await esbuild({ entryPoints: [join(dir, 'apps/shop/src/show.tsx')], outfile, bundle: true, platform: 'node', jsx: 'automatic', nodePaths: [resolve('node_modules')] })
    expect(node(dir, outfile).split('\n')).toEqual(['5 × Riesling: €60.00', '6 × Riesling: €64.80', 'Closed today'])
  })
  test('the entry keeps the name closed, and a path past it stays open', async () => {
    write(join(dir, 'apps/shop/deep.js'), `import '@hillside/wine/src/price.ts'`)
    expect(node(join(dir, 'apps/shop'), 'deep.js')).toContain('ERR_PACKAGE_PATH_NOT_EXPORTED')
    write(join(dir, 'apps/shop/src/inside.ts'), readFileSync(join(samples, 'apps/shop/src/mistake-inside-wrong.ts'), 'utf8') + '\nconsole.log(sixRieslings.toFixed(2))')
    const outfile = join(dir, 'inside.mjs')
    await esbuild({ entryPoints: [join(dir, 'apps/shop/src/inside.ts')], outfile, bundle: true, format: 'esm' })
    expect(node(dir, outfile)).toBe('64.80')
    rmSync(join(dir, 'apps/shop/src/inside.ts'))
  })
})

describe.concurrent('what is not named', () => {
  test('works by chance, in the version of somebody else, and breaks when they stop using it', async () => {
    const dir = repo({ '.': rootPackage, 'packages/wine': winePackage, 'apps/shop': { ...unnamed, type: 'module' }, 'apps/cellar': withTiny({ name: 'cellar', dependencies: {} }, 2) })
    write(join(dir, 'apps/shop/open.js'), `import { version } from 'tiny-dates'\nconsole.log(version)`)
    expect((await npm(dir, 'install')).ok).toBe(true)
    expect(node(join(dir, 'apps/shop'), 'open.js')).toBe('2')
    write(join(dir, 'apps/cellar/package.json'), { name: 'cellar', type: 'module' })
    expect((await npm(dir, 'install')).ok).toBe(true)
    expect(node(join(dir, 'apps/shop'), 'open.js')).toContain("Cannot find package 'tiny-dates'")
  })
  test('one lock file can hold two versions of a library', async () => {
    const dir = repo({ '.': rootPackage, 'packages/wine': winePackage, 'apps/shop': withTiny(shopPackage, 1), 'apps/cellar': withTiny({ name: 'cellar', dependencies: {} }, 2) })
    for (const app of ['shop', 'cellar']) write(join(dir, 'apps', app, 'v.js'), `import { version } from 'tiny-dates'\nconsole.log(version)`)
    expect((await npm(dir, 'install')).ok).toBe(true)
    expect([node(join(dir, 'apps/shop'), 'v.js'), node(join(dir, 'apps/cellar'), 'v.js')]).toEqual(['1', '2'])
  })
})

describe.concurrent('the order of the work', () => {
  const packages = { 'packages/wine': { ...winePackage, ...says }, 'packages/labels': { name: 'labels', dependencies: { '@hillside/wine': '*' }, ...says }, 'apps/shop': { name: 'shop', dependencies: { labels: '*' }, ...says } }
  test.each([
    ['apps first, as they are listed', orderWrong, ['shop', 'labels', '@hillside/wine']],
    ['packages first, but labels before the wine that it needs', { ...orderWrong, workspaces: rootPackage.workspaces }, ['labels', '@hillside/wine', 'shop']],
    ['right, when somebody writes the order down', orderRight, ['@hillside/wine', 'labels', 'shop']],
  ])('%s', async (_, root, order) => {
    const dir = repo({ '.': root, ...packages })
    expect((await npm(dir, 'install')).ok).toBe(true)
    expect((await npm(dir, 'run build --silent')).text.trim().split(/\s+/)).toEqual(order)
  })
  test('a package without tests is an error, unless you say --if-present', async () => {
    const dir = repo({ '.': rootPackage, 'packages/wine': winePackage })
    expect((await npm(dir, 'install')).ok).toBe(true)
    expect((await npm(dir, 'test --workspaces')).ok).toBe(false)
    expect((await npm(dir, 'test')).ok).toBe(true)
  })
})

describe.concurrent('the version', () => {
  const install = (wine: object, shop: object) => npm(repo({ '.': rootPackage, 'packages/wine': wine, 'apps/shop': shop }), 'install')
  const asked = 'request to http://127.0.0.1:9/@hillside%2fwine failed'
  test('when it does not fit, npm asks the registry', async () => {
    expect((await install(versionWrong.wine, versionWrong.shop)).text).toContain(asked)
    expect((await npm(repo({ '.': rootPackage, 'packages/wine': question.wine, 'apps/tasting': { ...question.tasting, dependencies: { '@hillside/wine': question.tasting.dependencies['@hillside/wine'] } } }), 'install')).text).toContain(asked)
  })
  test('with a star it always fits', async () => {
    expect((await install(versionRight.wine, versionRight.shop)).ok).toBe(true)
    expect((await install({ ...versionRight.wine, version: '7.0.0' }, versionRight.shop)).ok).toBe(true)
  })
  test('with a star and a slip in the name, npm asks the registry too', async () => {
    expect((await install(versionRight.wine, { ...versionRight.shop, dependencies: { '@hillside/wines': '*' } })).text).toContain('@hillside%2fwines failed')
  })
  test('npm does not know workspace:*', async () => {
    expect((await install(versionRight.wine, { ...versionRight.shop, dependencies: { '@hillside/wine': 'workspace:*' } })).text).toContain('EUNSUPPORTEDPROTOCOL')
  })
  test('a private package is not published', async () => {
    const publish = async (wine: object) => (await npm(join(repo({ '.': rootPackage, 'packages/wine': wine }), 'packages/wine'), 'publish --dry-run')).text
    expect(await publish({ ...versionRight.wine, private: false })).toContain('+ @hillside/wine@1.0.0')
    expect(await publish(versionRight.wine)).not.toContain('+ @hillside/wine')
  })
})
