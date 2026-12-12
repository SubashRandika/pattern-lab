import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import { App as Starter } from './samples/challenge/starter/app'
import { Counter } from './samples/counter'
import { Search as Focus } from './samples/focus'
import { Messages } from './samples/messages'
import { Player as AgainRight } from './samples/mistake-again-right'
import { Player as AgainWrong } from './samples/mistake-again-wrong'
import { Title as EarlyRight } from './samples/mistake-early-right'
import { Title as EarlyWrong } from './samples/mistake-early-wrong'
import { Filter as LostRight } from './samples/mistake-lost-right'
import { Filter as LostWrong } from './samples/mistake-lost-wrong'
import { Form as ReadRight } from './samples/mistake-read-right'
import { Form as ReadWrong } from './samples/mistake-read-wrong'
import { Notice as RemoveRight } from './samples/mistake-remove-right'
import { Notice as RemoveWrong } from './samples/mistake-remove-wrong'
import { Likes as ShowRight } from './samples/mistake-show-right'
import { Likes as ShowWrong } from './samples/mistake-show-wrong'
import { Votes } from './samples/question-three'
import { Search as Recap } from './samples/recap'
import { Stopwatch } from './samples/stopwatch'
import { Login } from './samples/text-field'
import { Stopwatch as Watch1 } from './samples/watch-1'
import { Stopwatch as Watch2 } from './samples/watch-2'
import { Stopwatch as Watch3 } from './samples/watch-3'

beforeEach(() => { vi.useFakeTimers() })
afterEach(() => { vi.clearAllTimers(); vi.useRealTimers() })

const wait = (seconds: number) => act(() => { vi.advanceTimersByTime(seconds * 1000) })
const click = (name: string | RegExp, which = 0) => fireEvent.click(screen.getAllByRole('button', { name })[which]!)
const times = () => screen.getAllByText(/^\d+ s$/).map((p) => p.textContent)

describe('the problem', () => {
  test('1: a variable forgets the timer', () => {
    render(<Watch1 />)
    click('Start')
    wait(2)
    click('Stop')
    wait(2)
    expect(times()).toEqual(['4 s'])
  })
  test('2: outside, two stopwatches share it', () => {
    render(<><Watch2 /><Watch2 /></>)
    click('Start', 0)
    click('Start', 1)
    wait(1)
    click('Stop', 0)
    wait(2)
    expect(times()).toEqual(['3 s', '1 s'])
  })
  test('3: searching the page finds the wrong field', () => {
    render(<><Watch3 /><Watch3 /></>)
    click('Start', 1)
    click('Stop')
    expect(screen.getAllByRole('textbox')[0]).toHaveFocus()
  })
})

describe('implementations', () => {
  test('counting changes nothing on the page until it is shown', () => {
    render(<Counter />)
    click('Count')
    click('Count')
    expect(screen.getByText('Shown: 0')).toBeVisible()
    click('Show')
    expect(screen.getByText('Shown: 2')).toBeVisible()
  })
  test('a button goes to its own field', () => {
    render(<><Focus /><Focus /></>)
    click('Go to the search field', 1)
    expect(screen.getAllByRole('textbox')[1]).toHaveFocus()
  })
  test('the stopwatch starts once, stops, goes on, and leaves nothing behind', () => {
    const { unmount } = render(<Stopwatch />)
    click('Start')
    click('Start')
    wait(2)
    expect(times()).toEqual(['2 s'])
    click('Stop')
    wait(5)
    click('Start')
    wait(1)
    expect(times()).toEqual(['3 s'])
    unmount()
    expect(vi.getTimerCount()).toBe(0)
  })
  test('Enter in the name goes to the password', () => {
    render(<Login />)
    fireEvent.keyDown(screen.getByLabelText('Name'), { key: 'Enter' })
    expect(screen.getByLabelText('Password')).toHaveFocus()
  })
  test('the list scrolls to a message, and forgets the ones that are gone', () => {
    const scroll = vi.fn()
    Element.prototype.scrollIntoView = function (this: Element) { scroll(this.textContent) }
    render(<Messages />)
    click('To the first message')
    expect(scroll).toHaveBeenLastCalledWith('Hello')
    for (let i = 0; i < 2; i++) click('Delete the last one')
    expect(screen.getAllByRole('listitem')).toHaveLength(1)
    click('To the first message')
    expect(scroll).toHaveBeenCalledTimes(2)
    Reflect.deleteProperty(Element.prototype, 'scrollIntoView')
  })
  test('the recap works', () => {
    const log = vi.spyOn(console, 'log').mockImplementation(() => {})
    render(<Recap />)
    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'tea' } })
    click('Clear')
    click('Clear')
    expect(log.mock.calls.flat()).toEqual(['Search number 1 is over', 'Search number 2 is over'])
    expect(screen.getByRole('textbox')).toHaveValue('')
    expect(screen.getByRole('textbox')).toHaveFocus()
    log.mockRestore()
  })
  test('the challenge starts with a clock that cannot be stopped', () => {
    render(<Starter />)
    click('Start')
    wait(1)
    click('Stop')
    wait(1)
    expect(times()).toEqual(['2 s', '0 s'])
  })
})

describe('mistakes', () => {
  test('a ref is not shown, until something else runs the component', () => {
    const { rerender, unmount } = render(<ShowWrong />)
    click(/Likes/)
    expect(screen.getByRole('button')).toHaveTextContent('Likes: 0')
    rerender(<ShowWrong />)
    expect(screen.getByRole('button')).toHaveTextContent('Likes: 1')
    unmount()
    render(<ShowRight />)
    click(/Likes/)
    expect(screen.getByRole('button')).toHaveTextContent('Likes: 1')
  })
  test.each([['the field is not there yet', EarlyWrong, false], ['flushSync brings it at once', EarlyRight, true]])('%s', (_, Title, focused) => {
    render(<Title />)
    click('Edit the title')
    expect(document.activeElement === screen.getByRole('textbox')).toBe(focused)
  })
  test('removing an element by hand takes the whole page down later', () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {})
    const wrong = render(<RemoveWrong />)
    click('Hide')
    expect(() => click('Mark as read')).toThrow(/not a child/)
    expect(wrong.container).toBeEmptyDOMElement()
    render(<RemoveRight />)
    click('Hide')
    click('Mark as read')
    expect(screen.getByRole('button', { name: 'Hide' })).toBeVisible()
    expect(screen.queryByText(/closed/)).toBeNull()
    error.mockRestore()
  })
  test.each([['a call runs every time', AgainWrong, 2], ['a function runs once', AgainRight, 1]])('%s', (_, Player, times) => {
    const log = vi.spyOn(console, 'log').mockImplementation(() => {})
    const load = vi.fn(() => 'Blue')
    render(<Player load={load} />)
    click('Louder')
    expect(load).toHaveBeenCalledTimes(times)
    click('Play')
    expect(log).toHaveBeenCalledWith('Playing Blue')
    log.mockRestore()
  })
  test.each([['refs', ReadWrong], ['the form itself', ReadRight]])('%s can read the fields', (_, Form) => {
    const send = vi.fn()
    render(<Form send={send} />)
    fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'Ada' } })
    fireEvent.change(screen.getByLabelText('City'), { target: { value: 'Galle' } })
    click('Send')
    expect(send).toHaveBeenCalledWith('Ada', 'Galle')
  })
  test.each([['the focus is lost with the button', LostWrong, false], ['it returns to the button that opened the panel', LostRight, true]])('%s', (_, Filter, kept) => {
    render(<Filter />)
    screen.getByRole('button', { name: 'Done' }).focus()
    click('Done')
    expect(document.activeElement === screen.getByRole('button', { name: 'Filter' })).toBe(kept)
    if (!kept) expect(document.body).toHaveFocus()
  })
})

test('the question is right: a ref counts at once, and survives', () => {
  const log = vi.spyOn(console, 'log').mockImplementation(() => {})
  render(<Votes />)
  for (const name of ['Vote', 'Vote', 'Next round', 'Vote', 'Next round']) click(name)
  expect(log.mock.calls.flat()).toEqual([2, 3])
  log.mockRestore()
})
