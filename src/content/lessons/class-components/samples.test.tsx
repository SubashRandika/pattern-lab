import { act, fireEvent, render, screen } from '@testing-library/react'
import { Component, StrictMode, useEffect, useLayoutEffect, type ComponentType } from 'react'
import { readFileSync } from 'node:fs'
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import { compile } from '@/test/react-compiler.mjs'
import { SkateCount as Found } from './samples/count-1'
import { SkateCount as WithHook } from './samples/count-2'
import { SkateCount as Loops } from './samples/count-3'
import { SkateCount as WithHookOutside } from './samples/use-skates-left'
import { SkateCount as EmptyRight } from './samples/mistake-empty-right'
import { SkateCount as EmptyWrong } from './samples/mistake-empty-wrong'
import { ReserveButton as LateRight } from './samples/mistake-late-right'
import { ReserveButton as LateWrong } from './samples/mistake-late-wrong'
import { LessonForm as MergeRight } from './samples/mistake-merge-right'
import { LessonForm as MergeWrong } from './samples/mistake-merge-wrong'
import { Desk as PureRight } from './samples/mistake-pure-right'
import { Desk as PureWrong } from './samples/mistake-pure-wrong'
import { LapCounter as ThisRight } from './samples/mistake-this-right'
import { LapCounter as ThisWrong } from './samples/mistake-this-wrong'
import { Ticket } from './samples/old-ticket'
import { Lane } from './samples/question-log'
import { Price } from './samples/question-price'
import { SkateCount as Recap } from './samples/recap'
import { ReserveButton as LateFunction } from './samples/reserve-function'
import { giveBack, hire } from './samples/rink'
import { SkateCount as Class } from './samples/skate-count'
import { SkateCount as Fn } from './samples/skate-count-function'

const text = (container: HTMLElement) => container.textContent!
const number = (container: HTMLElement) => Number(/(\d+) pairs/.exec(text(container))![1])
const hirePair = (size: number) => act(() => hire(size))
const pairBack = (size: number) => act(() => giveBack(size))
const quiet = () => vi.spyOn(console, 'error').mockImplementation(() => {})
/** What the browser reports as an uncaught error, such as one in an event handler. */
function uncaught(run: () => void) {
  const messages: string[] = []
  const listener = (event: ErrorEvent) => { event.preventDefault(); messages.push(event.message) }
  window.addEventListener('error', listener)
  run()
  window.removeEventListener('error', listener)
  return messages
}
afterEach(() => { vi.restoreAllMocks(); vi.useRealTimers() })

/** The number for size 42, as the correct component shows it. */
const leftOf42 = () => { const r = render(<Fn size={42} />); const left = number(r.container); r.unmount(); return left }

describe.each<[string, ComponentType<{ size: number }>]>([
  ['the class', Class], ['the function', Fn], ['the function with a hook of its own', WithHookOutside], ['the class of the recap', Recap], ['the right effect', EmptyRight],
])('%s', (_, SkateCount) => {
  test.each([['', false], [', in Strict Mode', true]])('follows the number and the size%s', (_name, strict) => {
    const page = (size: number) => (strict ? <StrictMode><SkateCount size={size} /></StrictMode> : <SkateCount size={size} />)
    const { container, rerender } = render(page(38))
    const before = number(container)
    hirePair(38)
    expect(number(container)).toBe(before - 1)
    rerender(page(42))
    expect(number(container)).toBe(leftOf42())
    hirePair(38)
    expect(number(container)).toBe(leftOf42())
    pairBack(38)
    pairBack(38)
  })
})

test.each<[string, ComponentType<{ size: number }>]>([['the class as found', Found], ['the effect with an empty list', EmptyWrong]])('%s keeps the number of the old size', (_, SkateCount) => {
  const { container, rerender } = render(<SkateCount size={38} />)
  const of38 = number(container)
  rerender(<SkateCount size={42} />)
  expect(text(container)).toContain('Size 42')
  expect(of38).not.toBe(leftOf42())
  expect(number(container)).toBe(of38)
})

test('a hook in a class is an error, and watching again after every update never ends', () => {
  quiet()
  expect(() => render(<WithHook size={38} />)).toThrow('Invalid hook call')
  expect(() => render(<Loops size={38} />)).toThrow('Maximum update depth exceeded')
})

test('a function around an old class hands it the value of a hook', () => {
  const { container } = render(<Ticket size={42} />)
  const left = leftOf42()
  expect(text(container)).toBe('Ticket for size 42')
  for (let i = 0; i < left; i++) hirePair(42)
  expect(text(container)).toBe('Sold out')
  for (let i = 0; i < left; i++) pairBack(42)
  expect(text(container)).toBe('Ticket for size 42')
})

test('a method that is handed over loses its class, and an arrow function keeps it', () => {
  const { container, unmount } = render(<ThisWrong />)
  expect(uncaught(() => fireEvent.click(screen.getByRole('button'))).join()).toContain("reading 'setState'")
  expect(text(container)).toBe('0 laps')
  unmount()
  render(<ThisRight />)
  fireEvent.click(screen.getByRole('button'))
  expect(screen.getByRole('button')).toHaveTextContent('1 laps')
})

test.each([['the class', LateWrong, 42], ['the class that takes the size first', LateRight, 38], ['the function', LateFunction, 38]])('after a wait, %s names the right or the wrong size', async (_, ReserveButton, said) => {
  vi.useFakeTimers()
  const { rerender } = render(<ReserveButton size={38} />)
  fireEvent.click(screen.getByRole('button'))
  rerender(<ReserveButton size={42} />)
  await act(() => vi.advanceTimersByTimeAsync(1000))
  expect(screen.getByRole('button')).toHaveTextContent(`Size ${said} is yours`)
})

test('useState replaces the object: the day is gone after one letter', () => {
  const type = () => fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'Ann' } })
  const { container, unmount } = render(<MergeWrong />)
  type()
  expect(text(container)).toBe('Ann skates on ')
  unmount()
  const right = render(<MergeRight />)
  type()
  expect(text(right.container)).toBe('Ann skates on Monday')
})

test('setState merges: the other fields stay', () => {
  class Form extends Component { state = { name: '', day: 'Monday' }; render() { return <button onClick={() => this.setState({ name: 'Ann' })}>{this.state.name} on {this.state.day}</button> } }
  render(<Form />)
  fireEvent.click(screen.getByRole('button'))
  expect(screen.getByRole('button')).toHaveTextContent('Ann on Monday')
})

test('a PureComponent does not notice a changed array', () => {
  const { unmount } = render(<PureWrong />)
  fireEvent.click(screen.getByRole('button'))
  expect(screen.getByText('Waiting: Ann')).toBeInTheDocument()
  unmount()
  render(<PureRight />)
  fireEvent.click(screen.getByRole('button'))
  expect(screen.getByText('Waiting: Ann, Bo')).toBeInTheDocument()
})

describe('what the lesson says about the moments', () => {
  let log: string[]
  beforeEach(() => { log = []; vi.spyOn(console, 'log').mockImplementation((line: string) => { log.push(line) }) })

  test('a new prop renders and updates, and does not mount again', () => {
    const { rerender, unmount } = render(<Lane number={1} />)
    expect(log.splice(0)).toEqual(['render', 'mount'])
    rerender(<Lane number={2} />)
    expect(log.splice(0)).toEqual(['render', 'update'])
    unmount()
    expect(log).toEqual(['unmount'])
  })

  test('Strict Mode mounts, takes away and mounts again', () => {
    render(<StrictMode><Lane number={1} /></StrictMode>)
    expect(log.filter((line) => line !== 'render')).toEqual(['mount', 'unmount', 'mount'])
  })

  test('componentDidMount runs with the layout effects, before the other effects', () => {
    class Old extends Component { componentDidMount() { log.push('class') } render() { return null } }
    function New() { useLayoutEffect(() => { log.push('layout effect') }); useEffect(() => { log.push('effect') }); return null }
    render(<><New /><Old /></>)
    expect(log).toEqual(['layout effect', 'class', 'effect'])
  })
})

test('state that was worked out from a prop keeps the old price', () => {
  const { rerender } = render(<Price member={false} />)
  rerender(<Price member />)
  fireEvent.click(screen.getByRole('button'))
  expect(screen.getByRole('button')).toHaveTextContent('2 for €12')
})

test('the React Compiler changes the function, and leaves the class alone', async () => {
  const compiled = async (file: string) => {
    const { code } = await compile(readFileSync(`src/content/lessons/class-components/samples/${file}`, 'utf8'), file)
    return code.includes('react/compiler-runtime')
  }
  expect([await compiled('skate-count-function.tsx'), await compiled('skate-count.tsx')]).toEqual([true, false])
})
