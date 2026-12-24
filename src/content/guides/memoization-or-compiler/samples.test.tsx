// The samples run twice: as written, and as the React Compiler makes them. How long each takes in Edge is in D-111.
import { readFileSync } from 'node:fs'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import * as compilerRuntime from 'react/compiler-runtime'
import type { ComponentType } from 'react'
import ts from 'typescript'
import { beforeEach, expect, test, vi } from 'vitest'
import { compile } from '@/test/react-compiler.mjs'
import { logRuns, takeRuns } from '@/test/run-log'
import * as orders from './samples/orders'

vi.mock('react', async (original) => (await import('@/test/run-log')).logMemo(original))
vi.mock('react/jsx-runtime', (original) => logRuns(original))

type Page = ComponentType<{ locked?: boolean }>
type Options = { compiled: boolean; changes?: [string, string][] }

/** Runs a sample, compiled or as written, after some changes to its code. Says which components the compiler left as written. */
async function load(file: string, { compiled, changes = [] }: Options): Promise<{ OrdersPage: Page; left: string[] }> {
  let code = readFileSync(`src/content/guides/memoization-or-compiler/samples/${file}.tsx`, 'utf8').replaceAll('\r\n', '\n')
  for (const [from, to] of changes) {
    if (!code.includes(from)) throw new Error(`${file} has no ${from}`)
    code = code.replace(from, to)
  }
  const made = compiled ? await compile(code, `${file}.tsx`) : { code, events: [] }
  const left = made.events.filter((event) => event.kind !== 'CompileSuccess').map((event) => String(event.kind))
  const { outputText } = ts.transpileModule(made.code, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX } })
  const modules: Record<string, unknown> = { react: await import('react'), 'react/jsx-runtime': await import('react/jsx-runtime'), 'react/compiler-runtime': compilerRuntime, './orders': orders }
  if (code.includes("'./orders-page'")) modules['./orders-page'] = await load('orders-page', { compiled })
  const exports = {} as { OrdersPage: Page }
  new Function('require', 'exports', outputText)((name: string) => modules[name], exports)
  return { ...exports, left }
}

beforeEach(() => void vi.spyOn(Date.prototype, 'toLocaleDateString'))

/** How many rows run, and how many dates are written, when something happens. */
function count(act: () => void) {
  takeRuns()
  vi.mocked(Date.prototype.toLocaleDateString).mockClear()
  act()
  return { rows: takeRuns().filter((name) => name === 'OrderRow').length, dates: vi.mocked(Date.prototype.toLocaleDateString).mock.calls.length }
}
const type = (value: string) => fireEvent.change(screen.getByRole('textbox', { name: 'Note for the driver' }), { target: { value } })
const order = (n: number) => document.querySelectorAll('li button')[n]!

/** A letter, then the first order, then another one. */
async function measure(file: string, options: Options) {
  const { OrdersPage, left } = await load(file, options)
  render(<OrdersPage />)
  const result = { left, letter: count(() => type('a')), first: count(() => fireEvent.click(order(0))), another: count(() => fireEvent.click(order(1))) }
  expect(order(0)).toHaveAttribute('aria-pressed', 'false')
  expect(order(1)).toHaveAttribute('aria-pressed', 'true')
  cleanup()
  return result
}
const all = { rows: 300, dates: 300 }, none = { rows: 0, dates: 0 }

test('as written, a letter and a selection run every row, and each writes its date', async () => {
  expect(await measure('orders-page', { compiled: false })).toEqual({ left: [], letter: all, first: all, another: all })
})

test('by hand, a letter runs no row, and a selection runs two at most', async () => {
  expect(await measure('by-hand', { compiled: false })).toEqual({ left: [], letter: none, first: { rows: 1, dates: 1 }, another: { rows: 2, dates: 2 } })
})

test('by hand, one function written inside map undoes it', async () => {
  const { letter } = await measure('by-hand', { compiled: false, changes: [['onSelect={select}', 'onSelect={() => select(order.id)}']] })
  expect(letter).toEqual(all)
})

test('compiled, a letter runs no row. A selection calls them all, and no date is written again', async () => {
  expect(await measure('orders-page', { compiled: true })).toEqual({ left: [], letter: none, first: { rows: 300, dates: 0 }, another: { rows: 300, dates: 0 } })
})

test('compiled, memoization by hand keeps working', async () => {
  expect(await measure('by-hand', { compiled: true })).toEqual({ left: [], letter: none, first: { rows: 1, dates: 0 }, another: { rows: 2, dates: 0 } })
})

test('compiled, a row that is left as written needs memo by hand', async () => {
  const changes: [string, string][] = [['RowProps) {', "RowProps) {\n  'use no memo'"]]
  expect((await measure('orders-page', { compiled: true, changes })).another).toEqual(all)
  expect((await measure('by-hand', { compiled: true, changes })).another).toEqual({ rows: 2, dates: 2 })
})

test('a missing dependency: a locked page still selects, and the compiler leaves the page as written', async () => {
  for (const compiled of [false, true]) {
    const { OrdersPage, left } = await load('locked-page', { compiled })
    expect(left).toEqual(compiled ? ['CompileError'] : [])
    const { rerender } = render(<OrdersPage locked={false} />)
    expect(count(() => type('a')).rows).toBe(300)
    rerender(<OrdersPage locked />)
    fireEvent.click(order(0))
    expect(order(0)).toHaveAttribute('aria-pressed', 'true')
    cleanup()
  }
})

test('compiled without useCallback, a locked page selects nothing, and a letter runs no row', async () => {
  const changes: [string, string][] = [['const select = useCallback((id: number) => {', 'function select(id: number) {'], ['  }, [])', '  }']]
  const { OrdersPage, left } = await load('locked-page', { compiled: true, changes })
  expect(left).toEqual([])
  const { rerender } = render(<OrdersPage locked={false} />)
  expect(count(() => type('a')).rows).toBe(0)
  rerender(<OrdersPage locked />)
  fireEvent.click(order(0))
  expect(order(0)).toHaveAttribute('aria-pressed', 'false')
})
