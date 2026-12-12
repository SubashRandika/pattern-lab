import { act, fireEvent, render, screen } from '@testing-library/react'
import { StrictMode } from 'react'
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import { App as Starter } from './samples/challenge/starter/app'
import { Clock } from './samples/clock'
import { Order as ClickRight } from './samples/mistake-click-right'
import { Order as ClickWrong } from './samples/mistake-click-wrong'
import { News as MovingRight } from './samples/mistake-moving-right'
import { News as MovingWrong } from './samples/mistake-moving-wrong'
import { Team as RaceRight } from './samples/mistake-race-right'
import { Team as RaceWrong } from './samples/mistake-race-wrong'
import { Points as StaleRight } from './samples/mistake-stale-right'
import { Points as StaleWrong } from './samples/mistake-stale-wrong'
import { Live as TwiceRight } from './samples/mistake-twice-right'
import { Live as TwiceWrong } from './samples/mistake-twice-wrong'
import { Stadium as TwoRight } from './samples/mistake-two-right'
import { Stadium as TwoWrong } from './samples/mistake-two-wrong'
import { Profile } from './samples/profile'
import { Room } from './samples/question-order'
import { Score as Recap } from './samples/recap'
import { Score as Score1 } from './samples/score-1'
import { Score as Score2 } from './samples/score-2'
import { Score as Score3 } from './samples/score-3'
import { Pitch } from './samples/use-window-width'
import { Video } from './samples/video'

beforeEach(() => { vi.useFakeTimers() })
afterEach(() => { vi.clearAllTimers(); vi.useRealTimers(); sessionStorage.clear() })

const wait = (ms: number) => act(() => { vi.advanceTimersByTime(ms) })
const click = (name?: string) => fireEvent.click(screen.getByRole('button', name ? { name } : undefined))
const text = () => document.querySelector('p')!.textContent

/** A connection that writes down what happens, and scores when the test says so. */
function stadium() {
  const log: string[] = []
  const open = new Map<number, { match: string; onGoal: () => void }>()
  let last = 0
  const connect = (match: string, onGoal: () => void) => {
    const id = ++last
    open.set(id, { match, onGoal })
    log.push(`join ${match}`)
    return () => { if (open.delete(id)) log.push(`leave ${match}`) }
  }
  return { connect, log, isOpen: () => [...open.values()].map((c) => c.match), goal: () => act(() => { for (const c of [...open.values()]) c.onGoal() }) }
}

describe('the problem', () => {
  test.each([['1: while rendering', Score1], ['2: in an effect without a list', Score2]])('%s, each goal opens one more connection, and goals count double', (_, Score) => {
    const { connect, isOpen, goal } = stadium()
    render(<Score match="Final" connect={connect} />)
    expect(isOpen()).toHaveLength(1)
    const seen = [1, 2, 3].map(() => { goal(); return text() })
    expect(seen).toEqual(['Watching Final. Goals seen: 1', 'Watching Final. Goals seen: 3', 'Watching Final. Goals seen: 6'])
    expect(isOpen()).toHaveLength(4)
  })
  test('3: with an empty list, it stays with the old match, and stays open', () => {
    const { connect, isOpen } = stadium()
    const { rerender, unmount } = render(<Score3 match="Final" connect={connect} />)
    rerender(<Score3 match="Semi-final" connect={connect} />)
    expect(text()).toContain('Semi-final')
    expect(isOpen()).toEqual(['Final'])
    unmount()
    expect(isOpen()).toEqual(['Final'])
  })
})

describe('implementations', () => {
  test('the clock counts, and stops when it leaves', () => {
    const { unmount } = render(<Clock />)
    wait(3000)
    expect(text()).toBe('Open for 3 s')
    unmount()
    expect(vi.getTimerCount()).toBe(0)
  })
  test('the video follows the state', () => {
    const play = vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue()
    const pause = vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => {})
    render(<Video file="goal.mp4" />)
    expect(play).not.toHaveBeenCalled()
    click('Play')
    expect(play).toHaveBeenCalledOnce()
    pause.mockClear()
    click('Pause')
    expect(pause).toHaveBeenCalledOnce()
  })
  test('the profile shows only the answer for its own id', async () => {
    const answers = new Map<number, () => void>()
    const load = (id: number) => new Promise<{ id: number; name: string }>((resolve) => { answers.set(id, () => resolve({ id, name: `Person ${id}` })) })
    const { rerender } = render(<Profile id={1} load={load} />)
    await act(async () => { answers.get(1)!() })
    expect(text()).toBe('Person 1')
    rerender(<Profile id={2} load={load} />)
    expect(text()).toBe('Loading…')
    rerender(<Profile id={3} load={load} />)
    await act(async () => { answers.get(3)!() })
    await act(async () => { answers.get(2)!() })
    expect(text()).toBe('Person 3')
  })
  test('the pitch follows the width of the window', () => {
    const { innerWidth } = window
    render(<Pitch />)
    expect(text()).toBe('The whole pitch')
    act(() => { window.innerWidth = 400; window.dispatchEvent(new Event('resize')) })
    expect(text()).toBe('Turn your phone')
    window.innerWidth = innerWidth
  })
  test('the recap works', () => {
    const { connect, log, goal } = stadium()
    const { rerender, unmount } = render(<Recap match="Final" connect={connect} />)
    goal()
    expect(text()).toBe('Watching Final. Goals seen: 1')
    rerender(<Recap match="Cup" connect={connect} />)
    unmount()
    expect(log).toEqual(['join Final', 'leave Final', 'join Cup', 'leave Cup'])
  })
  test('the challenge starts with more and more connections', () => {
    const log = vi.spyOn(console, 'log').mockImplementation(() => {})
    render(<Starter />)
    wait(2000)
    expect(log.mock.calls.flat()).toEqual(['Connected to Final. Open connections: 1', 'Connected to Final. Open connections: 2'])
    log.mockRestore()
  })
})

describe('mistakes', () => {
  test.each([['an effect sends the order again after a reload', ClickWrong, 2], ['a handler sends it once', ClickRight, 1]])('%s', (_, Order, times) => {
    const send = vi.fn()
    const { unmount } = render(<Order send={send} />)
    click('Order')
    expect(send).toHaveBeenCalledOnce()
    unmount()
    render(<Order send={send} />)
    expect(screen.getByRole('button', { name: 'Ordered' })).toBeVisible()
    expect(send).toHaveBeenCalledTimes(times)
  })
  test.each([['with the values of the first run, it stops counting', StaleWrong, '5 points'], ['with a function, it goes on', StaleRight, '15 points']])('%s', (_, Points, points) => {
    render(<Points step={5} />)
    wait(3000)
    expect(text()).toBe(points)
  })
  test.each([['a ref that forbids the second start leaves nothing open', TwiceWrong, []], ['with a cleanup, one connection is open', TwiceRight, ['Final']]])('in Strict Mode, %s', (_, Live, open) => {
    const { connect, isOpen } = stadium()
    render(<StrictMode><Live connect={connect} /></StrictMode>)
    expect(isOpen()).toEqual(open)
  })
  test.each([['a slow old answer wins', RaceWrong, 'Team 2: Reds'], ['it is ignored', RaceRight, 'Team 2: Blues']])('%s', async (_, Team, expected) => {
    const answers = new Map<number, (name: string) => void>()
    const load = (id: number) => new Promise<string>((resolve) => { answers.set(id, resolve) })
    const { rerender } = render(<Team id={1} load={load} />)
    rerender(<Team id={2} load={load} />)
    await act(async () => { answers.get(2)!('Blues') })
    await act(async () => { answers.get(1)!('Reds') })
    expect(text()).toBe(expected)
  })
  test.each([['together, a new sound closes the connection', TwoWrong, ['join Final', 'leave Final', 'join Final']], ['apart, it does not', TwoRight, ['join Final']]])('%s', (_, Stadium, expected) => {
    const { connect, log } = stadium()
    const silence = vi.fn()
    const play = () => silence
    const { rerender } = render(<Stadium match="Final" sound="crowd" connect={connect} play={play} />)
    rerender(<Stadium match="Final" sound="drums" connect={connect} play={play} />)
    expect(log).toEqual(expected)
    expect(silence).toHaveBeenCalledOnce()
  })
  test('only the better news can be stopped', () => {
    const { unmount } = render(<MovingWrong news={['One', 'Two']} />)
    wait(3000)
    expect(text()).toBe('Two')
    expect(screen.queryByRole('button')).toBeNull()
    unmount()
    render(<MovingRight news={['One', 'Two']} />)
    click('Pause')
    wait(9000)
    expect(text()).toBe('One')
    click('Go on')
    wait(3000)
    expect(text()).toBe('Two')
  })
})

test('the question is right: React leaves the old room first', () => {
  const log: string[] = []
  const write = (what: string) => { log.push(what) }
  const { rerender, unmount } = render(<Room name="Tea" log={write} />)
  rerender(<Room name="Work" log={write} />)
  unmount()
  expect(log).toEqual(['enter Tea', 'leave Tea', 'enter Work', 'leave Work'])
})
