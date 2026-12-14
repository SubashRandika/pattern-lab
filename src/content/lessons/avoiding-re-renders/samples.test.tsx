import { fireEvent, render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, test, vi } from 'vitest'
import { logRuns, takeRuns } from '@/test/run-log'
import { App as Starter } from './samples/challenge/starter/app'
import { SalesPanel as Crosshair } from './samples/crosshair'
import { SalesPanel as FunctionWrong } from './samples/mistake-function-wrong'
import { Workspace as AboveWrong } from './samples/mistake-above-wrong'
import { OrderRow as HoverRight } from './samples/mistake-hover-right'
import { OrderRow as HoverWrong } from './samples/mistake-hover-wrong'
import { Divider as MouseWrong } from './samples/mistake-mouse-wrong'
import { Workspace as NarrowRight } from './samples/mistake-narrow-right'
import { Workspace as NarrowWrong } from './samples/mistake-narrow-wrong'
import { orders } from './samples/orders'
import { Page as Pin } from './samples/question-pin'
import { Page as Taller } from './samples/question-taller'
import { Page as Wider } from './samples/question-wider'
import { Workspace as Recap } from './samples/recap'
import { OrderList } from './samples/rows'
import { SplitView as Slots } from './samples/slots'
import { Workspace as SplitView } from './samples/split-view'
import { App as Recommended } from './samples/workspace'
import { Workspace as Workspace1 } from './samples/workspace-1'
import { Workspace as Workspace2 } from './samples/workspace-2'
import { Workspace as Workspace3 } from './samples/workspace-3'

vi.mock('react/jsx-dev-runtime', (original) => logRuns(original))
vi.mock('react/jsx-runtime', (original) => logRuns(original))
beforeEach(() => void takeRuns())

const separator = () => screen.getByRole('separator', { name: 'Width of the summary' })
const resize = (key = 'ArrowRight') => fireEvent.keyDown(separator(), { key })
const width = () => separator().getAttribute('aria-valuenow')
const open = (id: number) => fireEvent.click(screen.getByRole('button', { name: new RegExp(`^${id} `) }))
const expanded = (id: number) => screen.getByRole('button', { name: new RegExp(`^${id} `) }).getAttribute('aria-expanded')
const times = (runs: string[], name: string) => runs.filter((run) => run === name).length
const sales = [3, 7, 4, 9, 6]

describe('the problem', () => {
  test('1: each move of the divider runs the workspace, the summary and all 500 rows', () => {
    render(<Workspace1 />)
    takeRuns()
    resize()
    const runs = takeRuns()
    expect(runs.slice(0, 3)).toEqual(['Workspace', 'Summary', 'Divider'])
    expect(times(runs, 'OrderRow')).toBe(500)
    expect(width()).toBe('296')
  })
  test('2: opening one order runs all 500 rows, and only one can be open', () => {
    render(<Workspace2 />)
    open(1003)
    takeRuns()
    open(1004)
    expect(times(takeRuns(), 'OrderRow')).toBe(500)
    expect([expanded(1003), expanded(1004)]).toEqual(['false', 'true'])
    expect(screen.getByText('Mugs, Coffee')).toBeInTheDocument()
  })
  test('3: the custom hook keeps its state in Workspace, so nothing changes', () => {
    render(<Workspace3 />)
    takeRuns()
    resize()
    const runs = takeRuns()
    expect(runs[0]).toBe('Workspace')
    expect(times(runs, 'OrderRow')).toBe(500)
    open(1002)
    expect(times(takeRuns(), 'OrderRow')).toBe(500)
  })
})

describe('implementations', () => {
  test('basic: a row with its own state runs alone, and several can be open', () => {
    render(<OrderList orders={orders} />)
    takeRuns()
    open(1002)
    expect(takeRuns()).toEqual(['OrderRow'])
    open(1005)
    expect([expanded(1002), expanded(1005)]).toEqual(['true', 'true'])
  })
  test('improved: the list passed as children does not run when the width changes', () => {
    render(<SplitView />)
    expect(times(takeRuns(), 'OrderRow')).toBe(500)
    resize()
    expect(takeRuns()).toEqual(['SplitView', 'Divider'])
    expect(width()).toBe('296')
  })
  test('recommended: the summary and the list stay still, and the page shows them', () => {
    render(<Recommended />)
    expect(screen.getByText('500 orders, €13960')).toBeInTheDocument()
    expect(screen.getAllByRole('listitem')).toHaveLength(500)
    takeRuns()
    resize()
    expect(takeRuns()).toEqual(['SplitView', 'Divider'])
  })
  test('typescript: the start width is used, and the slots stay still', () => {
    render(<Slots side={<p>Side</p>} start={320}><p>Main</p></Slots>)
    expect(width()).toBe('320')
    takeRuns()
    resize('ArrowLeft')
    expect(takeRuns()).toEqual(['SplitView', 'Divider'])
    expect(width()).toBe('304')
  })
  test('typescript: a function is not a ReactNode, so TypeScript refuses one as a slot', () => {
    // @ts-expect-error A function is not a ReactNode.
    const refused = () => <Slots side={() => <p>Side</p>}>Main</Slots>
    expect(refused).toBeTypeOf('function')
  })
  test('real world: moving the pointer runs the crosshair and not the chart', () => {
    render(<Crosshair sales={sales} />)
    const chart = screen.getByRole('img', { name: 'Sales per day' })
    takeRuns()
    fireEvent.pointerMove(chart, { clientX: 40 })
    fireEvent.pointerMove(chart, { clientX: 41 })
    expect(takeRuns()).toEqual(['Crosshair', 'Crosshair'])
    expect(chart.parentElement?.querySelector('[aria-hidden]')).toHaveStyle({ left: '41px' })
  })
  test('recap: dragging runs only the split view', () => {
    render(<Recap />)
    takeRuns()
    resize()
    expect(takeRuns()).toEqual(['SplitView', 'Divider'])
  })
  test('the challenge starter runs every row when the divider moves', () => {
    render(<Starter />)
    takeRuns()
    resize()
    expect(times(takeRuns(), 'OrderRow')).toBe(500)
  })
})

describe('the divider', () => {
  test('the arrow keys move it in steps of 16 pixels, between 200 and 480', () => {
    render(<SplitView />)
    for (let i = 0; i < 10; i++) resize('ArrowLeft')
    expect(width()).toBe('200')
    for (let i = 0; i < 30; i++) resize('ArrowRight')
    expect(width()).toBe('480')
  })
  test('a drag sets the width to where the pointer is', () => {
    vi.spyOn(Element.prototype, 'hasPointerCapture').mockReturnValue(true)
    render(<SplitView />)
    fireEvent.pointerMove(separator(), { clientX: 40 })
    expect(width()).toBe('320')
  })
  test('it can be reached with the keyboard, and says what it changes', () => {
    render(<SplitView />)
    expect(separator()).toHaveAttribute('tabindex', '0')
    expect(separator()).toHaveAttribute('aria-orientation', 'vertical')
  })
})

describe('mistakes', () => {
  test('a function instead of an element: the chart runs at every move', () => {
    render(<FunctionWrong sales={sales} />)
    takeRuns()
    fireEvent.pointerMove(screen.getByRole('img', { name: 'Sales per day' }), { clientX: 40 })
    expect(takeRuns()).toEqual(['Crosshair', 'SalesChart'])
  })
  test('children made by the component that changes run with it', () => {
    render(<AboveWrong />)
    takeRuns()
    resize()
    const runs = takeRuns()
    expect(runs.slice(0, 4)).toEqual(['Workspace', 'SplitView', 'Divider', 'OrderList'])
    expect(times(runs, 'OrderRow')).toBe(500)
  })
  test('cloneElement makes a new list at every move, even when narrow stays the same', () => {
    render(<NarrowWrong />)
    takeRuns()
    resize()
    expect(takeRuns()).toEqual(['SplitView', 'Divider', 'OrderList'])
    expect(screen.getByText('1001 Ada Lovelace')).toBeInTheDocument()
    for (let i = 0; i < 6; i++) resize()
    expect(screen.queryByText('1001 Ada Lovelace')).toBeNull()
  })
  test('with the columns left to CSS, the list never runs', () => {
    render(<NarrowRight />)
    takeRuns()
    for (let i = 0; i < 6; i++) resize()
    expect(takeRuns()).toEqual(Array(6).fill(['SplitView', 'Divider']).flat())
  })
  test('state for a hover runs the row twice for every row the pointer crosses', () => {
    render(<ul><HoverWrong order={orders[0]!} /></ul>)
    takeRuns()
    const row = screen.getByRole('listitem')
    fireEvent.pointerEnter(row)
    fireEvent.pointerLeave(row)
    expect(takeRuns()).toEqual(['OrderRow', 'OrderRow'])
  })
  test('a hover left to CSS runs nothing', () => {
    render(<ul><HoverRight order={orders[0]!} /></ul>)
    takeRuns()
    const row = screen.getByRole('listitem')
    fireEvent.pointerEnter(row)
    fireEvent.pointerLeave(row)
    expect(takeRuns()).toEqual([])
    expect(row).toHaveClass('order-row')
  })
  test('a divider for the mouse only is not a control, and the keyboard cannot reach it', () => {
    const onResize = vi.fn()
    const { container } = render(<MouseWrong width={280} onResize={onResize} />)
    expect(screen.queryByRole('separator')).toBeNull()
    const line = container.firstElementChild as HTMLElement
    expect(line.tabIndex).toBe(-1)
    fireEvent.keyDown(line, { key: 'ArrowRight' })
    expect(onResize).not.toHaveBeenCalled()
  })
})

describe('questions', () => {
  test('taller: the owner and what it makes run, and the chart does not', () => {
    render(<Taller />)
    takeRuns()
    fireEvent.click(screen.getByRole('button', { name: 'Taller' }))
    expect(takeRuns()).toEqual(['Resizable', 'Size'])
  })
  test('wider: the state is in Page, so Page makes a new chart element each time', () => {
    render(<Wider />)
    takeRuns()
    fireEvent.click(screen.getByRole('button', { name: 'Wider' }))
    expect(takeRuns()).toEqual(['Page', 'Frame', 'Chart'])
  })
  test('pin: calling body while Card runs makes the chart again', () => {
    render(<Pin />)
    takeRuns()
    fireEvent.click(screen.getByRole('button', { name: 'Pin' }))
    expect(takeRuns()).toEqual(['Card', 'Chart'])
  })
})
