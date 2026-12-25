import { act, fireEvent, render, screen } from '@testing-library/react'
import { Component, type ComponentType } from 'react'
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import { Countdown, SingerScreen as WithRenderProp } from './samples/countdown'
import { LightDesk } from './samples/light-desk'
import { SingerScreen as Alone } from './samples/singer-screen'
import { SingerScreen as WithHook, useCountdown } from './samples/use-countdown'
import { SingerScreen as WithHoc, withCountdown } from './samples/with-countdown'

const text = () => document.body.textContent
const wait = (seconds: number) => { for (let n = 0; n < seconds; n++) act(() => { vi.advanceTimersByTime(1000) }) }
beforeEach(() => { vi.useFakeTimers() })
afterEach(() => { vi.useRealTimers(); vi.restoreAllMocks() })

describe.each<[string, ComponentType<{ onSing: () => void }>]>([
  ['the screen of the beginning', Alone], ['the hook', WithHook], ['the render prop', WithRenderProp], ['the higher-order component', WithHoc],
])('%s', (_, Screen) => {
  test('counts to the turn, and only then lets the singer start', () => {
    const onSing = vi.fn()
    render(<Screen onSing={onSing} />)
    expect(text()).toBe('Your song starts in 20Sing')
    expect(screen.getByRole('button')).toBeDisabled()
    wait(19)
    expect(text()).toBe('Your song starts in 1Sing')
    wait(1)
    expect(text()).toBe('Your turn!Sing')
    expect(vi.getTimerCount()).toBe(0)
    fireEvent.click(screen.getByRole('button'))
    expect(onSing).toHaveBeenCalledOnce()
  })
  test('stops when it leaves the page', () => {
    render(<Screen onSing={() => {}} />).unmount()
    expect(vi.getTimerCount()).toBe(0)
  })
})

test('the old desk gets the number, and turns the lights on once', () => {
  const onLights = vi.fn()
  render(<LightDesk onLights={onLights} />)
  wait(19)
  expect(text()).toBe('Stage lights in 1')
  expect(onLights).not.toHaveBeenCalled()
  wait(3)
  expect(onLights).toHaveBeenCalledOnce()
})

describe('in a class', () => {
  test('a hook throws', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    // eslint-disable-next-line react-hooks/rules-of-hooks
    class Desk extends Component { render() { return useCountdown(3) } }
    expect(() => render(<Desk />)).toThrow('Invalid hook call')
  })
  test('a render prop and a wrapper work, but only the wrapper gives the number to other methods', () => {
    const seen: unknown[] = []
    class Drawn extends Component<{ left?: number }> {
      componentDidUpdate() { seen.push(this.props.left) }
      render() { return <Countdown seconds={3}>{(left) => <i>{left}</i>}</Countdown> }
    }
    const drawn = render(<Drawn />)
    wait(1)
    expect(text()).toBe('2')
    expect(seen).toEqual([])
    drawn.unmount()
    class Given extends Component<{ left: number }> {
      componentDidUpdate() { seen.push(this.props.left) }
      render() { return <i>{this.props.left}</i> }
    }
    const Wrapped = withCountdown<object>(Given, 3)
    render(<Wrapped />)
    wait(1)
    expect(text()).toBe('2')
    expect(seen).toEqual([2])
  })
})

test('two wrappers give the same prop, and one number is lost', () => {
  const Both = withCountdown<object>(withCountdown<{ left: number }>(({ left }) => <i>{left}</i>, 5), 60)
  render(<Both />)
  expect(text()).toBe('5')
})

test('each second, the hook runs its component, and the render prop only the function', () => {
  const runs = { hook: 0, page: 0, fn: 0 }
  function Hook() { runs.hook++; return useCountdown(9) }
  function Page() { runs.page++; return <Countdown seconds={9}>{(left) => { runs.fn++; return left }}</Countdown> }
  render(<><Hook /><Page /></>)
  Object.assign(runs, { hook: 0, page: 0, fn: 0 })
  wait(3)
  expect(runs).toEqual({ hook: 3, page: 0, fn: 3 })
})
