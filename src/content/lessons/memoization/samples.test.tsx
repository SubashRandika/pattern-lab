import { fireEvent, render, screen } from '@testing-library/react'
import { createContext, memo, use, useState } from 'react'
import { beforeEach, describe, expect, test, vi } from 'vitest'
import { logRuns, takeRuns } from '@/test/run-log'
import { BoardView } from './samples/board'
import { App as Starter } from './samples/challenge/starter/app'
import { Inbox as Handlers } from './samples/handlers'
import { App as Recommended, Inbox as Recommendable } from './samples/inbox'
import { Inbox as Inbox1 } from './samples/inbox-1'
import { Inbox as Inbox2 } from './samples/inbox-2'
import { Inbox as Inbox3 } from './samples/inbox-3'
import { allMessages } from './samples/messages'
import { ReplyBox as CallbackRight } from './samples/mistake-callback-right'
import { ReplyBox as CallbackWrong } from './samples/mistake-callback-wrong'
import { Dashboard as ChildrenRight } from './samples/mistake-children-right'
import { Dashboard as ChildrenWrong } from './samples/mistake-children-wrong'
import { Inbox as CompareRight } from './samples/mistake-compare-right'
import { Inbox as CompareWrong } from './samples/mistake-compare-wrong'
import { MessageRow as NamesRight } from './samples/mistake-names-right'
import { MessageRow as NamesWrong } from './samples/mistake-names-wrong'
import { Inbox as ObjectsWrong } from './samples/mistake-objects-wrong'
import { Inbox as StaleRight } from './samples/mistake-stale-right'
import { Inbox as StaleWrong } from './samples/mistake-stale-wrong'
import { Shop } from './samples/question-add'
import { Report } from './samples/question-points'
import { Inbox as Recap } from './samples/recap'
import { Inbox as Row } from './samples/row'
import { Inbox as Typed, type MessageRowProps } from './samples/typed'

// The helper is imported here, because this file imports React itself before the helper is ready.
vi.mock('react', async (original) => (await import('@/test/run-log')).logMemo(original))
vi.mock('react/jsx-dev-runtime', (original) => logRuns(original))
vi.mock('react/jsx-runtime', (original) => logRuns(original))
beforeEach(() => void takeRuns())

const rows = () => takeRuns().filter((run) => run === 'MessageRow').length
const pick = (from: string, nth = 0) => fireEvent.click(screen.getAllByRole('button', { name: new RegExp(`^${from}:`) })[nth]!)
const archive = (from: string, nth = 0) => fireEvent.click(screen.getAllByRole('button', { name: new RegExp(`^Archive: ${from}`) })[nth]!)
const senders = () => screen.getAllByRole('listitem').map((item) => item.textContent?.split(':')[0])

describe('the problem', () => {
  test('1: selecting one message runs all 1,000 rows', () => {
    render(<Inbox1 />)
    takeRuns()
    pick('Grace')
    expect(rows()).toBe(1000)
  })
  test('2: memo changes nothing while each row gets a new function', () => {
    render(<Inbox2 />)
    takeRuns()
    pick('Grace')
    expect(rows()).toBe(1000)
  })
  test('3: one new formatter at each render runs every row again', () => {
    render(<Inbox3 />)
    takeRuns()
    pick('Grace')
    expect(rows()).toBe(1000)
    expect(screen.getAllByRole('button', { name: /^Ada:/ })[0]).toHaveTextContent('Ada: Lunch on Friday?, 14 Dec')
  })
})

describe('implementations', () => {
  test('basic: with the setter itself, selecting runs one row, then two', () => {
    render(<Row />)
    takeRuns()
    pick('Grace')
    expect(rows()).toBe(1)
    pick('Alan')
    expect(rows()).toBe(2)
  })
  test('improved: the same handlers at every render, acting on the latest messages', () => {
    render(<Handlers />)
    takeRuns()
    pick('Grace')
    expect(rows()).toBe(1)
    archive('Ada')
    expect(rows()).toBe(0)
    archive('Alan')
    expect(senders().slice(0, 3)).toEqual(['Grace', 'Edsger', 'Barbara'])
  })
  test('recommended: selecting runs the rows that changed, and the reading pane', () => {
    render(<Recommended />)
    expect(screen.getAllByRole('listitem')).toHaveLength(1000)
    takeRuns()
    pick('Grace')
    expect(takeRuns()).toEqual(['Inbox', 'MessageRow', 'ReadingPane'])
    pick('Alan')
    expect(takeRuns()).toEqual(['Inbox', 'MessageRow', 'MessageRow', 'ReadingPane'])
  })
  test('recommended: useMemo keeps the formatter until the language changes', () => {
    const { rerender } = render(<Recommendable initial={allMessages.slice(0, 3)} locale="en-GB" />)
    rerender(<Recommendable initial={allMessages.slice(0, 3)} locale="en-GB" />)
    expect(takeRuns().filter((run) => run === 'MessageRow')).toHaveLength(3)
    rerender(<Recommendable initial={allMessages.slice(0, 3)} locale="de-DE" />)
    expect(rows()).toBe(3)
    expect(screen.getByRole('button', { name: /^Ada:/ })).toHaveTextContent('14. Dez.')
  })
  test('typescript: clicking the selected message again closes it', () => {
    render(<Typed />)
    pick('Grace')
    expect(screen.getAllByRole('listitem')[1]).toHaveAttribute('aria-current', 'true')
    takeRuns()
    pick('Grace')
    expect(rows()).toBe(1)
    expect(screen.getAllByRole('listitem')[1]).toHaveAttribute('aria-current', 'false')
  })
  test('typescript: memo keeps the props of what it wraps', () => {
    const props: MessageRowProps = { message: allMessages[0]!, selected: false, onSelect: () => {} }
    // @ts-expect-error onSelect is required.
    const missing: MessageRowProps = { message: allMessages[0]!, selected: false }
    expect([props, missing]).toHaveLength(2)
  })
  test('real world: moving a card runs the two columns it touches', () => {
    render(<BoardView initial={{ todo: [{ id: 1, title: 'Plan the trip' }], doing: [], done: [{ id: 2, title: 'Book a room' }] }} />)
    takeRuns()
    fireEvent.click(screen.getByRole('button', { name: 'Move on: Plan the trip' }))
    expect(takeRuns()).toEqual(['BoardView', 'Column', 'Column'])
    expect(screen.getByRole('region', { name: 'Doing' })).toHaveTextContent('Plan the trip')
  })
  test('recap: archiving runs no row', () => {
    render(<Recap />)
    takeRuns()
    archive('Lunch')
    expect(takeRuns()).toEqual(['Inbox'])
  })
  test('the challenge starter shows 1,000 messages', () => {
    render(<Starter />)
    expect(screen.getAllByRole('listitem')).toHaveLength(1000)
  })
})

describe('what memo compares', () => {
  test('a memo component still runs when a context it reads changes', () => {
    const Unit = createContext('°C')
    const Reading = memo(function Reading() { return <p>{use(Unit)}</p> })
    function Page() {
      const [unit, setUnit] = useState('°C')
      return <Unit value={unit}><button onClick={() => setUnit('°F')}>Fahrenheit</button><Reading /></Unit>
    }
    render(<Page />)
    takeRuns()
    fireEvent.click(screen.getByRole('button', { name: 'Fahrenheit' }))
    expect(takeRuns()).toEqual(['Page', 'Reading'])
  })
})

describe('mistakes', () => {
  test('a function with missing dependencies brings an archived message back', () => {
    render(<StaleWrong />)
    archive('Ada')
    archive('Alan')
    expect(senders()).toEqual(['Ada', 'Grace', 'Edsger', 'Barbara'])
  })
  test('an updater function archives from the latest messages', () => {
    render(<StaleRight />)
    archive('Ada')
    archive('Alan')
    expect(senders()).toEqual(['Grace', 'Edsger', 'Barbara'])
  })
  test('a memo wrapper with children runs at every letter, and so does the chart', () => {
    render(<ChildrenWrong sales={[3, 7, 4]} />)
    takeRuns()
    fireEvent.change(screen.getByRole('textbox', { name: 'Note' }), { target: { value: 'a' } })
    expect(takeRuns()).toEqual(['Dashboard', 'Panel', 'SalesChart'])
  })
  test('memo on the chart itself skips it', () => {
    render(<ChildrenRight sales={[3, 7, 4]} />)
    takeRuns()
    fireEvent.change(screen.getByRole('textbox', { name: 'Note' }), { target: { value: 'a' } })
    expect(takeRuns()).toEqual(['Dashboard', 'Panel'])
  })
  test('a comparison of ids only leaves “(new)” after “Mark all as read”', () => {
    render(<CompareWrong />)
    fireEvent.click(screen.getByRole('button', { name: 'Mark all as read' }))
    expect(screen.queryAllByText('(new)')).toHaveLength(4)
  })
  test('the default comparison shows every change', () => {
    render(<CompareRight />)
    expect(screen.queryAllByText('(new)')).toHaveLength(4)
    fireEvent.click(screen.getByRole('button', { name: 'Mark all as read' }))
    expect(screen.queryAllByText('(new)')).toHaveLength(0)
  })
  test('a new object for each row runs every row', () => {
    render(<ObjectsWrong />)
    takeRuns()
    pick('Grace')
    expect(rows()).toBe(1000)
  })
  test.each([['useCallback', CallbackWrong], ['plain functions', CallbackRight]])('a reply box with %s sends and clears the same way', (_, ReplyBox) => {
    const onSend = vi.fn()
    render(<ReplyBox onSend={onSend} />)
    fireEvent.change(screen.getByRole('textbox', { name: 'Reply' }), { target: { value: 'Thanks' } })
    fireEvent.click(screen.getByRole('button', { name: 'Send' }))
    expect(onSend).toHaveBeenCalledWith('Thanks')
    expect(screen.getByRole('textbox', { name: 'Reply' })).toHaveValue('')
  })
  test('buttons that are all called “Archive” do not say which message they archive', () => {
    render(<ul>{allMessages.slice(0, 3).map((m) => <NamesWrong key={m.id} message={m} onArchive={() => {}} />)}</ul>)
    expect(screen.getAllByRole('button', { name: 'Archive' })).toHaveLength(3)
  })
  test('with the sender and subject in the name, each button says what it does', () => {
    render(<ul>{allMessages.slice(0, 3).map((m) => <NamesRight key={m.id} message={m} onArchive={() => {}} />)}</ul>)
    expect(screen.getAllByRole('button').map((b) => b.getAttribute('aria-label'))).toEqual(['Archive: Ada, Lunch on Friday?', 'Archive: Grace, Slides for Monday', 'Archive: Alan, Chess club'])
  })
})

describe('questions', () => {
  test('add: a function that depends on the basket is new after each change, so every product runs', () => {
    render(<Shop />)
    takeRuns()
    fireEvent.click(screen.getByRole('button', { name: 'Add Tea' }))
    expect(takeRuns()).toEqual(['Shop', 'Product', 'Product', 'Product'])
  })
  test('points: an array made in the JSX runs the chart at every letter', () => {
    render(<Report sales={[{ year: 2026, amount: 5 }, { year: 2025, amount: 3 }]} year={2026} />)
    takeRuns()
    fireEvent.change(screen.getByRole('textbox', { name: 'Note' }), { target: { value: 'a' } })
    expect(takeRuns()).toEqual(['Report', 'Chart'])
  })
})
