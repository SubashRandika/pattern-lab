import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, test, vi } from 'vitest'
import { Header as EverywhereRight } from './samples/mistake-everywhere-right'
import { Header as EverywhereWrong } from './samples/mistake-everywhere-wrong'
import { summary as averageRight } from './samples/mistake-average-right'
import { summary as averageWrong } from './samples/mistake-average-wrong'
import { Timed as LoopRight } from './samples/mistake-loop-right'
import { Timed as LoopWrong } from './samples/mistake-loop-wrong'
import { Search as SetterRight } from './samples/mistake-setter-right'
import { Search as SetterWrong } from './samples/mistake-setter-wrong'
import { byPrice, makeProducts } from './samples/products'
import { RenderCounter } from './samples/question-counter'
import { Report } from './samples/question-measure'
import { Page as Recap } from './samples/recap'
import { Measured, median, type Measurement } from './samples/render-times'
import { Reported } from './samples/report'
import { Search } from './samples/search'
import { Search as Search1 } from './samples/search-1'
import { Search as Search2 } from './samples/search-2'
import { Search as Search3 } from './samples/search-3'
import { watchSlowInteractions } from './samples/slow-interactions'
import { timed } from './samples/timed'

vi.mock('./samples/products', async (original) => {
  const actual = await original<typeof import('./samples/products')>()
  return { ...actual, byPrice: vi.fn(actual.byPrice) }
})

const type = (value: string, name = 'Search') => fireEvent.change(screen.getByRole('textbox', { name }), { target: { value } })
const logs = () => vi.spyOn(console, 'log').mockImplementation(() => {})
const said = (log: ReturnType<typeof logs>) => log.mock.calls.map((call) => String(call[0]))
const few = makeProducts(50)

describe('the problem', () => {
  test.each([['1', Search1], ['2: even with memo', Search2]])('%s: every letter sorts all products again', (_, Page) => {
    vi.mocked(byPrice).mockClear()
    render(<Page products={few} />)
    type('l')
    type('la')
    expect(byPrice).toHaveBeenCalledTimes(3)
  })
  test('3: the Profiler names the slow part', () => {
    const log = logs()
    render(<Search3 products={few} />)
    type('l')
    expect(said(log).map((line) => line.split(':')[0])).toEqual(['Results (mount)', 'Basket (mount)', 'Results (update)', 'Basket (update)'])
  })
  test('3: with many products, Results takes many times longer than Basket', () => {
    const log = logs()
    render(<Search3 products={makeProducts(20000)} />)
    type('l')
    const time = (id: string) => Number(said(log).find((line) => line.startsWith(`${id} (update)`))!.match(/([\d.]+) ms/)![1])
    expect(time('Results')).toBeGreaterThan(time('Basket') * 10 + 1)
  })
})

describe('implementations', () => {
  test('the products are sorted by price', () => {
    expect(byPrice(makeProducts(10)).map((p) => p.price)).toEqual([...makeProducts(10).map((p) => p.price)].sort((a, b) => a - b))
  })
  test('sorting once is enough, whatever is typed', () => {
    logs()
    vi.mocked(byPrice).mockClear()
    render(<Search products={few} />)
    type('l')
    type('la')
    expect(byPrice).toHaveBeenCalledTimes(1)
    expect(screen.getAllByRole('listitem').every((li) => li.textContent!.toLowerCase().includes('la'))).toBe(true)
  })
  test('sorting once makes each letter faster than sorting at every letter', () => {
    const many = makeProducts(20000)
    const updates = (Page: typeof Search1 | typeof Search) => {
      const log = logs()
      const { unmount } = render(<Page products={many} />)
      for (const text of ['l', 'la', 'lam']) type(text)
      const times = said(log).filter((line) => line.startsWith('Results (update)')).map((line) => Number(line.match(/([\d.]+) ms/)![1]))
      unmount()
      log.mockRestore()
      return times.reduce((sum, ms) => sum + ms, 0)
    }
    // One measurement can be disturbed by anything, as the lesson says. Take five of each, in turn, and compare the middle ones.
    const sorted: number[] = []
    const unsorted: number[] = []
    for (let round = 0; round < 5; round++) {
      sorted.push(updates(Search))
      unsorted.push(updates(Search3))
    }
    const middle = (list: number[]) => list.sort((a, b) => a - b)[2]!
    // Typically a third to a half of the time, so two thirds leaves room for a busy machine.
    expect(middle(sorted)).toBeLessThan((middle(unsorted) * 2) / 3)
  })
  test('timed returns the result and logs the time', () => {
    const log = logs()
    expect(timed('sum', () => 1 + 1)).toBe(2)
    expect(said(log)[0]).toMatch(/^sum: \d+\.\d ms$/)
  })
  test('Measured collects each commit, and the median ignores an outlier', () => {
    const into: Measurement[] = []
    const { rerender } = render(<Measured id="part" into={into}><p>a</p></Measured>)
    rerender(<Measured id="part" into={into}><p>b</p></Measured>)
    expect(into.map((m) => m.phase)).toEqual(['mount', 'update'])
    expect(median([3, 400, 5])).toBe(5)
    expect(median([2, 4, 6, 100])).toBe(5)
  })
  test('slow interactions are reported, quick ones are not', () => {
    let callback!: (list: { getEntries: () => { name: string; duration: number }[] }) => void
    const observe = vi.fn()
    const disconnect = vi.fn()
    vi.stubGlobal('PerformanceObserver', class { constructor(cb: typeof callback) { callback = cb } observe = observe; disconnect = disconnect })
    const report = vi.fn()
    const stop = watchSlowInteractions(report)
    callback({ getEntries: () => [{ name: 'click', duration: 350 }, { name: 'keydown', duration: 40 }] })
    expect(report).toHaveBeenCalledExactlyOnceWith('click', 350)
    expect(observe).toHaveBeenCalledWith(expect.objectContaining({ type: 'event' }))
    stop()
    expect(disconnect).toHaveBeenCalled()
    vi.unstubAllGlobals()
  })
  test('a visit that is not measured shows the same, and sends nothing quick', () => {
    const beacon = vi.fn()
    vi.stubGlobal('navigator', { ...navigator, sendBeacon: beacon })
    render(<><Reported id="a" measured={false}><p>Not measured</p></Reported><Reported id="b" measured><p>Measured</p></Reported></>)
    expect(screen.getByText('Not measured')).toBeVisible()
    expect(screen.getByText('Measured')).toBeVisible()
    expect(beacon).not.toHaveBeenCalled()
    vi.unstubAllGlobals()
  })
  test('the recap logs each commit', () => {
    const log = logs()
    render(<Recap />)
    type('a')
    expect(said(log).map((line) => line.split(':')[0])).toEqual(['Results mount', 'Results update'])
  })
})

describe('mistakes', () => {
  test('timing the setter measures nothing, the Profiler measures the render', () => {
    const many = makeProducts(20000)
    const log = logs()
    const { unmount } = render(<SetterWrong products={many} />)
    type('a')
    const guessed = Number(said(log).at(-1)!.match(/[\d.]+/)![0])
    unmount()
    log.mockClear()
    render(<SetterRight products={many} />)
    type('a')
    const measured = Number(said(log).find((line) => line.includes('update'))!.match(/took ([\d.]+)/)![1])
    expect(guessed).toBeLessThan(1)
    expect(measured).toBeGreaterThan(guessed)
  })
  test('state set in onRender renders forever, until React stops it', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    expect(() => render(<LoopWrong><p>part</p></LoopWrong>)).toThrow(/Maximum update depth/)
  })
  test('a ref collects quietly, and shows on request', () => {
    const { rerender } = render(<LoopRight><p>a</p></LoopRight>)
    rerender(<LoopRight><p>b</p></LoopRight>)
    fireEvent.click(screen.getByRole('button', { name: 'Show the times' }))
    expect(screen.getByText(/renders measured/).textContent).toMatch(/^[2-9] renders measured$/)
  })
  test('a Profiler around every small part shows the same page', () => {
    logs()
    const { container: many } = render(<EverywhereWrong />)
    const { container: none } = render(<EverywhereRight />)
    expect(many.textContent).toBe(none.textContent)
  })
  test('an average hides the wait that people notice', () => {
    const waits = [...Array<number>(19).fill(20), 900]
    expect(averageWrong(waits)).toBe('On average 64 ms')
    expect(averageRight(waits)).toBe('Usually 20 ms, slowest 900 ms, 1 of 20 over 200 ms')
  })
})

describe('the questions are right', () => {
  test('the time around the setter is close to nothing', () => {
    const log = logs()
    render(<Report rows={[1, 2]} />)
    fireEvent.click(screen.getByRole('button', { name: 'Next year' }))
    expect(Number(said(log)[0])).toBeLessThan(1)
    expect(screen.getByText('2 rows for 2026')).toBeVisible()
  })
  test('a counter in onRender never stops', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    expect(() => render(<RenderCounter><p>x</p></RenderCounter>)).toThrow(/Maximum update depth/)
  })
})
