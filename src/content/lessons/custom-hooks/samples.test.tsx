import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import { App as Starter } from './samples/challenge/starter/app'
import { InviteButton } from './samples/copy-invite'
import { CopyButton as CopyLink } from './samples/copy-link'
import { SaveButton as CopySave } from './samples/copy-save'
import { Menu as CleanRight } from './samples/mistake-clean-right'
import { Menu as CleanWrong } from './samples/mistake-clean-wrong'
import { Chat as MountRight } from './samples/mistake-mount-right'
import { Chat as MountWrong } from './samples/mistake-mount-wrong'
import { Map as ObjectRight } from './samples/mistake-object-right'
import { Map as ObjectWrong } from './samples/mistake-object-wrong'
import { People as PlainRight } from './samples/mistake-plain-right'
import { People as PlainWrong } from './samples/mistake-plain-wrong'
import { Shop as ShareRight } from './samples/mistake-share-right'
import { Shop as ShareWrong } from './samples/mistake-share-wrong'
import { Form as SilentRight } from './samples/mistake-silent-right'
import { Form as SilentWrong } from './samples/mistake-silent-wrong'
import { Votes } from './samples/question-two'
import { SaveButton as Recap } from './samples/recap'
import { DeleteButton } from './samples/use-confirm'
import { Search } from './samples/use-delayed'
import { App, SaveButton } from './samples/use-flash'
import { SaveButton as Basic } from './samples/use-saved'
import { Notes } from './samples/use-stored'

beforeEach(() => { vi.useFakeTimers() })
afterEach(() => { vi.useRealTimers(); localStorage.clear() })

const wait = (ms: number) => act(() => { vi.advanceTimersByTime(ms) })
const button = () => screen.getByRole('button')
const click = (name: string | RegExp) => fireEvent.click(screen.getByRole('button', { name }))

describe('the message', () => {
  test.each([['the original', CopySave], ['the first hook', Basic], ['the general hook', SaveButton], ['the recap', Recap]])('%s stays for two seconds after the last click', (_, Save) => {
    render(<Save />)
    fireEvent.click(button())
    expect(button()).toHaveTextContent('Saved')
    wait(1000)
    fireEvent.click(button())
    wait(1999)
    expect(button()).toHaveTextContent('Saved')
    wait(1)
    expect(button()).toHaveTextContent(/^Save$/)
  })
  test.each([['the original', CopySave, 0], ['the careless copy', CopyLink, 1]])('%s leaves the right number of timers behind', (_, Save, left) => {
    const { unmount } = render(<Save />)
    fireEvent.click(button())
    unmount()
    expect(vi.getTimerCount()).toBe(left)
  })
  test('the careless copy disappears too early after a second click', () => {
    render(<CopyLink />)
    fireEvent.click(button())
    wait(1000)
    fireEvent.click(button())
    wait(1000)
    expect(button()).toHaveTextContent('Copy link')
  })
  test('the hurried copy never changes back', () => {
    render(<InviteButton />)
    fireEvent.click(button())
    wait(60_000)
    expect(button()).toHaveTextContent('Sent')
  })
  test('two buttons do not affect each other', () => {
    render(<App />)
    click('Save')
    expect(screen.getByRole('button', { name: 'Saved' })).toBeVisible()
    expect(screen.getByRole('button', { name: 'Copy link' })).toBeVisible()
  })
})

describe('other hooks', () => {
  test('a delete button asks first, and forgets the question after three seconds', () => {
    const remove = vi.fn()
    render(<DeleteButton remove={remove} />)
    click('Delete')
    expect(remove).not.toHaveBeenCalled()
    click('Really delete?')
    expect(remove).toHaveBeenCalledOnce()
    wait(3000)
    expect(button()).toHaveTextContent('Delete')
  })
  test('a note is still there the next time', () => {
    const { unmount } = render(<Notes />)
    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'milk' } })
    unmount()
    render(<Notes />)
    expect(screen.getByRole('textbox')).toHaveValue('milk')
  })
  test('the search waits for a pause', () => {
    const find = vi.fn()
    render(<Search find={find} />)
    for (const text of ['r', 're', 'rea']) {
      fireEvent.change(screen.getByRole('textbox'), { target: { value: text } })
      expect(screen.getByRole('textbox')).toHaveValue(text)
      wait(200)
    }
    expect(find).not.toHaveBeenCalled()
    wait(100)
    expect(find.mock.calls).toEqual([['rea']])
  })
  test('two calls in one component have two counts', () => {
    render(<Votes />)
    click(/Yes/)
    click(/Yes/)
    click(/No/)
    expect(screen.getAllByRole('button').map((b) => b.textContent)).toEqual(['Yes 2', 'No 1'])
  })
})

describe('mistakes', () => {
  test.each([['two calls do not share a cart', ShareWrong, 0], ['one call in the parent does', ShareRight, 1]])('%s', (_, Shop, count) => {
    render(<Shop />)
    click('Add to cart')
    expect(screen.getByText(`In your cart: ${count}`)).toBeVisible()
  })
  test.each([['without cleanup, a closed menu still listens', CleanWrong, 1], ['with cleanup it does not', CleanRight, 0]])('%s', (_, Menu, calls) => {
    const close = vi.fn()
    const { unmount } = render(<Menu close={close} />)
    fireEvent.keyDown(window, { key: 'Escape' })
    expect(close).toHaveBeenCalledOnce()
    close.mockClear()
    unmount()
    fireEvent.keyDown(window, { key: 'Escape' })
    expect(close).toHaveBeenCalledTimes(calls)
  })
  test.each([['useMount stays in the old room', MountWrong, ['join Tea']], ['useRoom moves', MountRight, ['join Tea', 'leave Tea', 'join Work']]])('%s', (_, Chat, expected) => {
    const log: string[] = []
    const join = (room: string) => { log.push(`join ${room}`); return () => { log.push(`leave ${room}`) } }
    const { rerender } = render(<Chat room="Tea" join={join} />)
    rerender(<Chat room="Work" join={join} />)
    expect(screen.getByRole('heading', { name: 'Work' })).toBeVisible()
    expect(log).toEqual(expected)
  })
  test.each([['a new object loads again', ObjectWrong, 2], ['the same object does not', ObjectRight, 1]])('%s', (_, Map, loads) => {
    const load = vi.fn()
    render(<Map load={load} />)
    click('Bigger')
    expect(load).toHaveBeenCalledTimes(loads)
  })
  test('both lists show the full names', () => {
    const people = [{ first: 'Ada', last: 'Lovelace' }]
    render(<><PlainWrong people={people} /><PlainRight people={people} /></>)
    expect(screen.getAllByText('Ada Lovelace')).toHaveLength(2)
  })
  test('only the better form announces its message', () => {
    const { unmount } = render(<SilentWrong />)
    fireEvent.click(button())
    expect(screen.getByText('Your changes are saved.')).toBeVisible()
    expect(screen.queryByRole('status')).toBeNull()
    unmount()
    render(<SilentRight />)
    expect(screen.getByRole('status')).toBeEmptyDOMElement()
    fireEvent.click(button())
    expect(screen.getByRole('status')).toHaveTextContent('Your changes are saved.')
  })
})

test('the challenge starts with a button that never notices the connection is back', () => {
  render(<Starter />)
  click(/lose the connection/)
  expect(screen.getByText('You are offline')).toBeVisible()
  click(/get it back/)
  expect(screen.getByText('You are online')).toBeVisible()
  expect(screen.getByRole('button', { name: 'Waiting for a connection' })).toBeDisabled()
})
