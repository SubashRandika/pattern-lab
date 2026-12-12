import { act, fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, test, vi } from 'vitest'
import { logRuns, takeRuns } from '@/test/run-log'
import { App as Starter } from './samples/challenge/starter/app'
import { Page as ComesAndGoes } from './samples/comes-and-goes'
import { Measured } from './samples/measured'
import { Like as ForceRight } from './samples/mistake-force-right'
import { Like as ForceWrong } from './samples/mistake-force-wrong'
import { Save as HandRight } from './samples/mistake-hand-right'
import { Save as HandWrong } from './samples/mistake-hand-wrong'
import { Page as HiddenRight } from './samples/mistake-hidden-right'
import { Page as HiddenWrong } from './samples/mistake-hidden-wrong'
import { Code as KeyRight } from './samples/mistake-key-right'
import { Code as KeyWrong } from './samples/mistake-key-wrong'
import { Page as MemoRight } from './samples/mistake-memo-right'
import { Page as MemoWrong } from './samples/mistake-memo-wrong'
import { Ticket as OnceRight } from './samples/mistake-once-right'
import { Ticket as OnceWrong } from './samples/mistake-once-wrong'
import { Page as PageAll } from './samples/page-all'
import { Page as ByHand } from './samples/page-by-hand'
import { Page as NoProps } from './samples/page-no-props'
import { Page as Recap } from './samples/recap'
import { start } from './samples/root'
import { Page as StateDown } from './samples/state-down'

vi.mock('react/jsx-dev-runtime', (original) => logRuns(original))
vi.mock('react/jsx-runtime', (original) => logRuns(original))
// The log sees ordinary components only, so a component given to memo has to be logged on its way in.
vi.mock('react', async (original) => {
  const react = await original<typeof import('react')>()
  const { logged } = await import('@/test/run-log')
  const memo = (fn: () => null) => react.memo(logged(fn))
  return { ...react, memo, default: { ...react, memo } }
})
beforeEach(() => { takeRuns() })

const type = (value: string) => fireEvent.change(screen.getByRole('textbox'), { target: { value } })
const button = (name?: string) => screen.getByRole('button', name ? { name } : undefined)
const ran = (name: string) => takeRuns().includes(name)

describe('the problem', () => {
  test.each([['1: with the same props', PageAll], ['2: without props', NoProps]])('%s, the chart runs at every letter', (_, Page) => {
    render(<Page />)
    takeRuns()
    type('a')
    expect(screen.getByText('Looking for: a')).toBeVisible()
    expect(ran('SlowChart')).toBe(true)
  })
  test('3: by hand, nothing runs, and a new page has lost the text', () => {
    const { rerender } = render(<ByHand key="1" />)
    takeRuns()
    type('a')
    expect(screen.getByText('Looking for: a')).toBeVisible()
    expect(takeRuns()).toEqual([])
    rerender(<ByHand key="2" />)
    expect(screen.queryByText('Looking for: a')).toBeNull()
  })
})

describe('implementations', () => {
  test('a root shows the app, and can take it away', async () => {
    const element = document.body.appendChild(document.createElement('div'))
    let root!: ReturnType<typeof start>
    await act(async () => { root = start(element) })
    expect(screen.getAllByRole('listitem')).toHaveLength(3)
    await act(async () => { root.unmount() })
    expect(element).toBeEmptyDOMElement()
    element.remove()
  })
  test.each([['beside the chart', StateDown, 'SlowChart'], ['in the recap', Recap, 'Help']])('state %s does not run what is next to it', (_, Page, neighbour) => {
    render(<Page />)
    takeRuns()
    type('a')
    const runs = takeRuns()
    expect(runs).toEqual(['Search'])
    expect(runs).not.toContain(neighbour)
  })
  test('the profiler reports the first time and every update', () => {
    const report = vi.fn()
    render(<Measured report={report} />)
    type('a')
    expect(report.mock.calls.map(([line]) => line)).toEqual([expect.stringMatching(/^Page, mount: \d+ ms$/), expect.stringMatching(/^Page, update: \d+ ms$/)])
  })
  test('a note that leaves is forgotten', () => {
    const log = vi.fn()
    render(<ComesAndGoes log={log} />)
    type('milk')
    fireEvent.click(button('Close'))
    fireEvent.click(button('Open'))
    expect(screen.getByRole('textbox')).toHaveValue('')
    expect(log.mock.calls.flat()).toEqual(['appeared', 'left', 'appeared'])
  })
  test('the challenge starts with a field that loses the focus', async () => {
    vi.spyOn(console, 'log').mockImplementation(() => {})
    render(<Starter />)
    await userEvent.type(screen.getByRole('textbox'), 'ab')
    expect(screen.getByText('Your note: a')).toBeVisible()
    expect(screen.getByRole('textbox')).not.toHaveFocus()
  })
})

describe('mistakes', () => {
  test.each([['drawn while rendering, the number changes', OnceWrong, 2], ['drawn for the first state, it stays', OnceRight, 1]])('%s', (_, Ticket, number) => {
    let last = 0
    render(<Ticket draw={() => ++last} />)
    fireEvent.click(button())
    expect(button()).toHaveTextContent(`Your number: ${number}`)
  })
  test.each([['by hand, it still says Saved', HandWrong, 'Saved'], ['from state, it is right', HandRight, 'Not saved']])('%s', (_, Save, after) => {
    render(<Save />)
    expect(screen.getByText('Not saved')).toBeVisible()
    type('milk')
    fireEvent.click(button())
    expect(screen.getByText('Saved')).toBeVisible()
    type('milk and eggs')
    expect(screen.getByText(after)).toBeVisible()
  })
  test('a forced run updates one button, and state belongs to each', () => {
    const { unmount } = render(<><ForceWrong /><ForceWrong /></>)
    fireEvent.click(screen.getAllByRole('button')[0]!)
    expect(screen.getAllByRole('button').map((b) => b.textContent)).toEqual(['Likes: 1', 'Likes: 0'])
    fireEvent.click(screen.getAllByRole('button')[1]!)
    expect(screen.getAllByRole('button').map((b) => b.textContent)).toEqual(['Likes: 1', 'Likes: 2'])
    unmount()
    render(<ForceRight />)
    fireEvent.click(button())
    expect(button()).toHaveTextContent('Likes: 1')
  })
  test.each([['hidden with CSS, the chart runs', HiddenWrong, true], ['left out, it does not', HiddenRight, false]])('%s', (_, Page, runs) => {
    render(<Page />)
    takeRuns()
    type('a')
    expect(ran('SlowChart')).toBe(runs)
    fireEvent.click(button())
    expect(screen.getByText('Chart for 2026')).toBeVisible()
  })
  test.each([['with memo and a new object', MemoWrong], ['without memo', MemoRight]])('the title runs at every letter %s', (_, Page) => {
    render(<Page />)
    expect(ran('Title')).toBe(true)
    type('a')
    expect(ran('Title')).toBe(true)
  })
  test.each([['a new key throws people out of the form', KeyWrong, '1234', false], ['without it they can go on', KeyRight, '12345', true]])('%s', async (_, Code, value, focused) => {
    render(<Code />)
    await userEvent.type(screen.getByRole('textbox'), '12345')
    expect(screen.getByRole('textbox')).toHaveValue(value)
    expect(document.activeElement === screen.getByRole('textbox')).toBe(focused)
  })
})
