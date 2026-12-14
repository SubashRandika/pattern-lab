import { fireEvent, render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, test, vi } from 'vitest'
import { logRuns, takeRuns } from '@/test/run-log'
import { App as Starter } from './samples/challenge/starter/app'
import { LogView as GoToLine } from './samples/go-to-line'
import { makeLines } from './samples/lines'
import { LogView as Log1 } from './samples/log-1'
import { LogView as Log2 } from './samples/log-2'
import { LogView as Log3 } from './samples/log-3'
import { App as Recommended, LogView } from './samples/log-view'
import { LogView as FindRight } from './samples/mistake-find-right'
import { LogView as KeysRight } from './samples/mistake-keys-right'
import { LogView as KeysWrong } from './samples/mistake-keys-wrong'
import { LogView as ScrollWrong } from './samples/mistake-scroll-wrong'
import { SettingsList as ShortRight } from './samples/mistake-short-right'
import { SettingsList as ShortWrong } from './samples/mistake-short-wrong'
import { LogView as SizeWrong } from './samples/mistake-size-wrong'
import { LogView as QuestionKeys } from './samples/question-keys'
import { range } from './samples/question-range'
import { LogView as Recap } from './samples/recap'
import { VirtualList } from './samples/virtual-list'
import { topRow, visibleRows } from './samples/visible'
import { LogView as WindowList } from './samples/window-list'

vi.mock('react', async (original) => (await import('@/test/run-log')).logMemo(original))
vi.mock('react/jsx-dev-runtime', (original) => logRuns(original))
vi.mock('react/jsx-runtime', (original) => logRuns(original))
beforeEach(() => void takeRuns())

const lines = makeLines(1000)
const rows = () => screen.queryAllByRole('listitem')
const drawn = () => rows().map((item) => Number(item.getAttribute('aria-posinset')))
const shows = (n: number) => rows().some((item) => item.textContent?.startsWith(`Line ${n}:`))
const times = (runs: string[], name: string) => runs.filter((run) => run === name).length
const scrollTo = (pixels: number, name = 'Log lines') => {
  const box = screen.getByRole('region', { name })
  box.scrollTop = pixels
  fireEvent.scroll(box)
}
const pressed = () => screen.queryAllByRole('button', { pressed: true }).map((button) => button.textContent)

describe('the problem', () => {
  test('1: every one of 10,000 lines is on the page', () => {
    render(<Log1 lines={makeLines(10000)} />)
    expect(rows()).toHaveLength(10000)
  }, 20_000)
  test('2: pages of 100, and Find sees only one page', () => {
    render(<Log2 lines={makeLines(10000)} />)
    expect(rows()).toHaveLength(100)
    expect(screen.getByText('Page 1 of 100')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Next' }))
    expect(shows(101) && !shows(100)).toBe(true)
  })
  test('3: “Show 200 more” adds lines that never leave', () => {
    render(<Log3 lines={makeLines(10000)} />)
    expect(rows()).toHaveLength(200)
    fireEvent.click(screen.getByRole('button', { name: 'Show 200 more' }))
    fireEvent.click(screen.getByRole('button', { name: 'Show 200 more' }))
    expect(rows()).toHaveLength(600)
  })
})

describe('implementations', () => {
  test('basic: the window is the lines in view and the overscan, cut at both ends', () => {
    expect(visibleRows(0, 60, 20, 1000, 3)).toEqual({ first: 0, last: 6 })
    expect(visibleRows(100, 60, 20, 1000, 3)).toEqual({ first: 97, last: 106 })
    expect(visibleRows(998, 60, 20, 1000, 3)).toEqual({ first: 995, last: 1000 })
    expect(visibleRows(0, 50, 20, 1000, 0)).toEqual({ first: 0, last: 3 })
    expect([topRow(0, 20), topRow(39, 20), topRow(40, 20)]).toEqual([0, 1, 2])
  })
  test('improved: only the lines in view are drawn, wherever the box is', () => {
    render(<WindowList lines={lines} height={60} rowHeight={20} />)
    expect(rows()).toHaveLength(3)
    scrollTo(500 * 20)
    expect(rows().map((item) => item.textContent?.split(':')[0])).toEqual(['Line 501', 'Line 502', 'Line 503'])
  })
  test('recommended: the app draws about twenty of 10,000 lines, each with its place', () => {
    render(<Recommended />)
    expect(rows().length).toBeLessThanOrEqual(25)
    expect(drawn()[0]).toBe(1)
    expect(rows()[0]).toHaveAttribute('aria-setsize', '10000')
    expect(screen.getByRole('region', { name: 'Log lines' }).querySelector('ul')).toHaveStyle({ height: `${10000 * 24}px` })
  })
  test('recommended: scrolling within a line runs no row', () => {
    render(<LogView lines={lines} height={60} rowHeight={20} />)
    takeRuns()
    for (const pixels of [5, 10, 15]) scrollTo(pixels)
    const runs = takeRuns()
    expect(times(runs, 'Row')).toBe(0)
    expect(times(runs, 'LogView')).toBeLessThanOrEqual(1)
  })
  test('recommended: the last line can be reached', () => {
    render(<LogView lines={lines} height={60} rowHeight={20} />)
    scrollTo(1000 * 20 - 60)
    expect(drawn().at(-1)).toBe(1000)
  })
  test('typescript: any item, with a key and a row of its own', () => {
    type User = { email: string; name: string }
    const users: User[] = Array.from({ length: 500 }, (_, i) => ({ email: `user${i + 1}@example.com`, name: `User ${i + 1}` }))
    render(<VirtualList items={users} label="Users" height={100} rowHeight={20} getKey={(user) => user.email} renderRow={(user) => <strong>{user.name}</strong>} />)
    expect(rows()).toHaveLength(8)
    scrollTo(250 * 20, 'Users')
    expect(screen.getByText('User 251')).toBeInTheDocument()
    expect(drawn()).toContain(251)
    // @ts-expect-error A key must be a string or a number, not the whole user.
    const wrong = <VirtualList items={users} label="Users" height={100} rowHeight={20} getKey={(user) => user} renderRow={(user) => user.name} />
    expect(wrong).toBeDefined()
  })
  test('real world: “Go to line” shows the line asked for', () => {
    render(<GoToLine lines={lines} height={60} rowHeight={20} />)
    fireEvent.change(screen.getByRole('spinbutton', { name: 'Go to line' }), { target: { value: '500' } })
    fireEvent.click(screen.getByRole('button', { name: 'Go' }))
    expect(shows(500)).toBe(true)
    expect(shows(1)).toBe(false)
  })
  test('real world: a number past the end goes to the last line', () => {
    render(<GoToLine lines={lines} height={60} rowHeight={20} />)
    fireEvent.change(screen.getByRole('spinbutton', { name: 'Go to line' }), { target: { value: '5000' } })
    fireEvent.click(screen.getByRole('button', { name: 'Go' }))
    expect(shows(1000)).toBe(true)
  })
  test('recap: draws a window, and moves it with the scroll', () => {
    render(<Recap lines={lines} height={60} rowHeight={20} />)
    expect(drawn()).toEqual([1, 2, 3, 4, 5, 6])
    scrollTo(2000)
    expect(drawn()).toEqual([98, 99, 100, 101, 102, 103, 104, 105, 106])
  })
  test('the challenge starter shows only the first 50 lines', () => {
    render(<Starter />)
    expect(rows()).toHaveLength(50)
    expect(screen.getByText('9950 more lines are not shown.')).toBeInTheDocument()
  })
})

describe('mistakes', () => {
  test('rows keyed by their place: the pin moves to another line', () => {
    render(<KeysWrong lines={lines} height={60} rowHeight={20} />)
    fireEvent.click(screen.getByRole('button', { name: 'Pin line 3' }))
    scrollTo(100)
    expect(pressed()).toEqual(['Pin line 5'])
  })
  test('rows keyed by the line’s id: the pin stays', () => {
    render(<KeysRight lines={lines} height={60} rowHeight={20} />)
    fireEvent.click(screen.getByRole('button', { name: 'Pin line 3' }))
    scrollTo(100)
    expect(pressed()).toEqual(['Pin line 3'])
  })
  test('storing scrollTop runs LogView at every pixel', () => {
    render(<ScrollWrong lines={lines} height={60} rowHeight={20} />)
    takeRuns()
    for (const pixels of [5, 10, 15]) scrollTo(pixels)
    const runs = takeRuns()
    expect(times(runs, 'LogView')).toBe(3)
    expect(times(runs, 'Row')).toBe(0)
  })
  test('without aria-setsize, no row says how long the log is', () => {
    render(<SizeWrong lines={lines} height={60} rowHeight={20} />)
    expect(rows().length).toBeGreaterThan(0)
    expect(rows().filter((item) => item.hasAttribute('aria-setsize'))).toEqual([])
  })
  const settings = Array.from({ length: 40 }, (_, i) => ({ id: `s${i + 1}`, label: `Setting ${i + 1}` }))
  test('40 settings in a virtual list: most of them are not on the page', () => {
    render(<ShortWrong settings={settings} />)
    expect(screen.getAllByRole('checkbox').length).toBeLessThan(40)
  })
  test('40 settings in a plain list: every one is on the page', () => {
    render(<ShortRight settings={settings} />)
    expect(screen.getAllByRole('checkbox')).toHaveLength(40)
  })
  test('a search box finds lines that are not drawn, and says how many', () => {
    const all = makeLines(10000)
    render(<FindRight lines={all} />)
    expect(screen.getByRole('status')).toHaveTextContent('10000 lines')
    fireEvent.change(screen.getByRole('textbox', { name: 'Find in the log' }), { target: { value: '/login' } })
    expect(screen.getByRole('status')).toHaveTextContent(`${all.filter((line) => line.text.includes('/login')).length} lines`)
    expect(rows().every((item) => item.textContent?.includes('/login'))).toBe(true)
  })
})

describe('questions', () => {
  test('range: lines 39 to 46', () => expect(range).toEqual({ first: 38, last: 46 }))
  test('keys: after a short scroll, another line is pinned', () => {
    render(<QuestionKeys lines={lines} />)
    fireEvent.click(screen.getByRole('button', { name: 'Pin line 3' }))
    scrollTo(60)
    expect(pressed()).toEqual(['Pin line 4'])
  })
})
