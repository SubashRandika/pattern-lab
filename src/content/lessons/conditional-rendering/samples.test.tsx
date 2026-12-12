import { act, fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Fragment, Profiler, type ReactNode } from 'react'
import { describe, expect, test, vi } from 'vitest'
import { Greeting } from './samples/greeting'
import { App } from './samples/inbox'
import { Inbox as Early } from './samples/inbox-early'
import { Inbox as Nested } from './samples/inbox-nested'
import { Inbox as Search } from './samples/inbox-search'
import { Inbox as Typed } from './samples/inbox-typed'
import { Inbox as Zero } from './samples/inbox-zero'
import { Message } from './samples/message'
import { Files as EffectRight } from './samples/mistake-effect-right'
import { Files as EffectWrong } from './samples/mistake-effect-wrong'
import { Upload as FlagsRight } from './samples/mistake-flags-right'
import { Upload as FlagsWrong } from './samples/mistake-flags-wrong'
import { Menu as InvisibleRight } from './samples/mistake-invisible-right'
import { Menu as InvisibleWrong } from './samples/mistake-invisible-wrong'
import { Customer as PlaceRight } from './samples/mistake-place-right'
import { Customer as PlaceWrong } from './samples/mistake-place-wrong'
import { Temperature as TruthyRight } from './samples/mistake-truthy-right'
import { Temperature as TruthyWrong } from './samples/mistake-truthy-wrong'
import { Basket } from './samples/question-basket'
import { Orders } from './samples/question-order'
import { Inbox as Recap } from './samples/recap'

const click = (name: string) => fireEvent.click(screen.getByRole('button', { name }))

describe('the problem', () => {
  test('1: no messages leave a 0 on the page', () => {
    const { container, rerender } = render(<Zero messages={['Hi']} />)
    expect(screen.getByText('1 new')).toBeVisible()
    rerender(<Zero messages={[]} />)
    expect(container).toHaveTextContent(/^Inbox0$/)
  })
  test('2: while it loads, it says that there are no messages', () => {
    render(<Nested messages={[]} loading failed={false} />)
    expect(screen.getByText('No messages')).toBeVisible()
  })
  test.each([['3: with an early return, the field loses the focus', Early, false], ['outside the condition, the field keeps it', Search, true]])('%s', async (_, Inbox, kept) => {
    const { rerender } = render(<Inbox messages={['milk', 'eggs']} loading={false} />)
    await userEvent.type(screen.getByRole('textbox'), 'mi')
    rerender(<Inbox messages={[]} loading />)
    expect(screen.getByText('Loading…')).toBeVisible()
    rerender(<Inbox messages={['milk', 'eggs']} loading={false} />)
    expect(screen.getByRole('textbox')).toHaveValue('mi')
    expect(document.activeElement === screen.getByRole('textbox')).toBe(kept)
    expect(screen.getAllByRole('listitem').map((li) => li.textContent)).toEqual(['milk'])
  })
})

test('React shows 0 and NaN, and nothing for the other values that count as false', () => {
  const shown = (value: ReactNode) => { const { container, unmount } = render(<Fragment>{value}</Fragment>); const text = container.textContent; unmount(); return text }
  expect([false, true, null, undefined, ''].map(shown)).toEqual(['', '', '', '', ''])
  expect([0, NaN].map(shown)).toEqual(['0', 'NaN'])
})

describe('implementations', () => {
  test('a greeting, or a link', () => {
    const { rerender } = render(<Greeting name={null} />)
    expect(screen.getByRole('link', { name: 'Log in' })).toBeVisible()
    rerender(<Greeting name="Ada" />)
    expect(screen.getByText('Hello, Ada')).toBeVisible()
  })
  test('a message says only what is true', () => {
    render(<ul><Message from="Ada" unread files={2} /><Message from="Alan" unread={false} files={1} /><Message from="Grace" unread={false} files={0} /></ul>)
    expect(screen.getAllByRole('listitem').map((li) => li.textContent)).toEqual(['Ada, unread with 2 files', 'Alan with a file', 'Grace'])
  })
  test('the inbox has one answer for every case', () => {
    render(<App />)
    expect(screen.getByText('Loading…')).toBeVisible()
    click('Finish')
    expect(screen.getByText('No messages. Enjoy the quiet.')).toBeVisible()
    click('New message')
    expect(screen.getByText('1 new')).toBeVisible()
    expect(screen.getByRole('listitem')).toHaveTextContent('Message 1')
    click('Fail')
    expect(screen.getByRole('alert')).toBeVisible()
    expect(screen.queryByRole('listitem')).toBeNull()
    expect(screen.getByRole('heading', { name: 'Inbox' })).toBeVisible()
  })
  test('the typed inbox shows what belongs to each case', () => {
    const { rerender } = render(<Typed state={{ status: 'loading' }} />)
    expect(screen.getByText('Loading…')).toBeVisible()
    rerender(<Typed state={{ status: 'failed', reason: 'Offline' }} />)
    expect(screen.getByRole('alert')).toHaveTextContent('Offline')
    rerender(<Typed state={{ status: 'ready', messages: ['Hi'] }} />)
    expect(screen.getByRole('listitem')).toHaveTextContent('Hi')
  })
  test('a search without results says so', () => {
    render(<Search messages={['milk']} loading={false} />)
    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'tea' } })
    expect(screen.getByText('Nothing found for “tea”')).toBeVisible()
  })
  test('the recap works', () => {
    const { rerender } = render(<Recap loading messages={[]} />)
    expect(screen.getByText('Loading…')).toBeVisible()
    rerender(<Recap loading={false} messages={[]} />)
    expect(screen.getByText('No messages')).toBeVisible()
    rerender(<Recap loading={false} messages={['Hi']} />)
    expect(screen.getByRole('heading', { name: 'One message' })).toBeVisible()
    expect(screen.queryByText(/clean up/)).toBeNull()
  })
})

describe('mistakes', () => {
  test.each([['0 counts as false', TruthyWrong, 'Not measured'], ['asking for null is right', TruthyRight, '0 °C']])('%s', (_, Temperature, text) => {
    render(<Temperature degrees={0} />)
    expect(screen.getByText(text)).toBeVisible()
  })
  test.each([['the birthday moves into the tax number', PlaceWrong, '1990'], ['with keys, the tax number is empty', PlaceRight, '']])('%s', async (_, Customer, value) => {
    render(<Customer />)
    await userEvent.type(screen.getByRole('textbox', { name: 'Birthday' }), '1990')
    click('I am a company')
    expect(screen.getByRole('textbox', { name: 'Tax number' })).toHaveValue(value)
  })
  test.each([['two switches are both on', FlagsWrong, true], ['one status has one answer', FlagsRight, false]])('%s', async (_, Upload, still) => {
    render(<Upload send={() => Promise.reject(new Error('offline'))} />)
    await act(async () => { click('Send') })
    expect(screen.getByRole('alert')).toBeVisible()
    expect(screen.queryByText('Sending…') !== null).toBe(still)
  })
  test.each([['with an effect, the first answer is wrong', EffectWrong, ['0 files', 'No files']], ['while rendering, it is right at once', EffectRight, ['No files']]])('%s', (_, Files, expected) => {
    const seen: (string | null)[] = []
    const commit = vi.fn(() => { seen.push(document.body.textContent) })
    render(<Profiler id="files" onRender={commit}><Files files={[]} /></Profiler>)
    expect(seen).toEqual(expected)
  })
  test('Tab reaches what is only invisible', async () => {
    const { unmount } = render(<InvisibleWrong open={false} />)
    await userEvent.tab()
    expect(screen.getByRole('link')).toHaveFocus()
    unmount()
    render(<InvisibleRight open={false} />)
    await userEvent.tab()
    expect(screen.queryByRole('link')).toBeNull()
  })
})

describe('questions', () => {
  test('an empty basket says 0', () => expect(render(<Basket items={[]} />).container).toHaveTextContent(/^Basket: 0$/))
  test('orders that are loading look like no orders', () => {
    render(<Orders loading orders={[]} />)
    expect(screen.getByText('You have no orders')).toBeVisible()
  })
})
