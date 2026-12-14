// The samples of this lesson are compiled by the React Compiler before they run (vitest.config.mts), as in an app with the compiler on.
import { readFileSync } from 'node:fs'
import { fireEvent, render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, test, vi } from 'vitest'
import { compile } from '@/test/react-compiler.mjs'
import { logRuns, takeRuns } from '@/test/run-log'
import { Dashboard } from './samples/dashboard'
import { Dashboard as HandMemo } from './samples/dashboard-memo'
import { Dashboard as WithRef } from './samples/dashboard-ref'
import { Dashboard as Recap } from './samples/recap'
import { LogView as ListRight } from './samples/mistake-list-right'
import { LogView as ListWrong } from './samples/mistake-list-wrong'
import { Dashboard as OptedOut } from './samples/mistake-opt-out-wrong'
import { Report as SlowWrong } from './samples/mistake-slow-wrong'
import { summarise } from './samples/orders'
import { Page } from './samples/question-type'
import { Report } from './samples/report'
import { sales } from './samples/sales'

vi.mock('react', async (original) => (await import('@/test/run-log')).logMemo(original))
vi.mock('react/jsx-dev-runtime', (original) => logRuns(original))
vi.mock('react/jsx-runtime', (original) => logRuns(original))
vi.mock('./samples/orders', async (original) => {
  const actual = await original<typeof import('./samples/orders')>()
  return { ...actual, summarise: vi.fn(actual.summarise) }
})
beforeEach(() => void takeRuns())

/** What the compiler reports for a sample: the components it compiled, skipped as asked, or left as written because of an error. */
async function report(file: string, options = {}) {
  const { events } = await compile(readFileSync(`src/content/lessons/react-compiler/samples/${file}`, 'utf8'), file, options)
  return [...new Set(events.map((event) => `${event.kind}${event.fnName ? ` ${event.fnName}` : ''}`))]
}
const type = (name: string, value: string) => fireEvent.change(screen.getByRole('textbox', { name }), { target: { value } })
const orders = [{ customer: 'Ada', total: 30 }, { customer: 'Grace', total: 20 }, { customer: 'Ada', total: 10 }]

describe('the problem', () => {
  test('1: memoized by hand, typing a note runs only the dashboard', async () => {
    expect(await report('dashboard-memo.tsx')).toEqual(['CompileSuccess Dashboard'])
    render(<HandMemo sales={sales} year={2026} />)
    takeRuns()
    type('Note', 'a')
    expect(takeRuns()).toEqual(['Dashboard'])
  })
  test('2: the same plain code, compiled, does the same', async () => {
    expect(await report('dashboard.tsx')).toEqual(['CompileSuccess Dashboard'])
    render(<Dashboard sales={sales} year={2026} />)
    takeRuns()
    type('Note', 'a')
    expect(takeRuns()).toEqual(['Dashboard'])
    fireEvent.click(screen.getByRole('button', { name: 'February: 35' }))
    expect(screen.getByText('Picked: February')).toBeInTheDocument()
  })
  test('recap: compiled, typing a note runs only the dashboard', async () => {
    expect(await report('recap.tsx')).toEqual(['CompileSuccess Dashboard'])
    render(<Recap sales={sales} year={2026} />)
    takeRuns()
    type('Note', 'a')
    expect(takeRuns()).toEqual(['Dashboard'])
    fireEvent.click(screen.getByRole('button', { name: 'February: 35' }))
    expect(screen.getByText('Picked: February')).toBeInTheDocument()
  })
  test('3: a ref read while rendering makes the compiler leave the dashboard as written, and the chart runs again', async () => {
    expect(await report('dashboard-ref.tsx')).toEqual(['CompileError'])
    render(<WithRef sales={sales} year={2026} />)
    takeRuns()
    type('Note', 'a')
    expect(takeRuns()).toEqual(['Dashboard', 'SalesChart'])
  })
})

describe('implementations', () => {
  test('in annotation mode, only components marked with "use memo" are compiled', async () => {
    expect(await report('opt-in.tsx', { compilationMode: 'annotation' })).toEqual(['CompileSuccess Dashboard'])
    expect(await report('opt-in.tsx')).toEqual(['CompileSuccess Dashboard', 'CompileSuccess Help'])
  })
  test('useMemo keeps a slow calculation apart: typing a name does not add up the orders again', () => {
    render(<Report orders={orders} />)
    expect(screen.getByText('Ada: €40')).toBeInTheDocument()
    vi.mocked(summarise).mockClear()
    type('Customer', 'g')
    type('Customer', 'gr')
    expect(summarise).not.toHaveBeenCalled()
    expect(screen.getAllByRole('listitem').map((li) => li.textContent)).toEqual(['Grace: €20'])
  })
})

describe('mistakes', () => {
  test('compiled, the slow calculation still runs at every letter', async () => {
    expect(await report('mistake-slow-wrong.tsx')).toEqual(['CompileSuccess Report'])
    render(<SlowWrong orders={orders} />)
    vi.mocked(summarise).mockClear()
    type('Customer', 'g')
    type('Customer', 'gr')
    expect(summarise).toHaveBeenCalledTimes(2)
  })
  test('compiled, a long list still puts every line on the page', async () => {
    expect(await report('mistake-list-wrong.tsx')).toEqual(['CompileSuccess LogView'])
    const lines = Array.from({ length: 10000 }, (_, i) => `Line ${i + 1}`)
    render(<ListWrong lines={lines} />)
    expect(screen.getAllByRole('listitem')).toHaveLength(10000)
  })
  test('showing the lines a page at a time', () => {
    const lines = Array.from({ length: 10000 }, (_, i) => `Line ${i + 1}`)
    render(<ListRight lines={lines} />)
    expect(screen.getAllByRole('listitem')).toHaveLength(200)
    fireEvent.click(screen.getByRole('button', { name: 'Show 200 more' }))
    expect(screen.getAllByRole('listitem')).toHaveLength(400)
  })
  test('"use no memo" keeps the compiler out, and the chart runs at every letter', async () => {
    expect(await report('mistake-opt-out-wrong.tsx')).toEqual(['CompileSkip'])
    render(<OptedOut sales={sales} year={2026} />)
    takeRuns()
    type('Note', 'a')
    expect(takeRuns()).toEqual(['Dashboard', 'SalesChart'])
  })
})

describe('questions', () => {
  test('type: the page and the counter run, the header does not', () => {
    render(<Page />)
    takeRuns()
    type('Note', 'a')
    expect(takeRuns()).toEqual(['Page', 'Counter'])
  })
  test('rule: writing a ref while rendering makes the compiler leave the component as written', async () => {
    expect(await report('question-rule.tsx')).toEqual(['CompileError'])
  })
})
