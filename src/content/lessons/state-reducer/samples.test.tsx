import { StrictMode } from 'react'
import { act, render, renderHook, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, test, vi } from 'vitest'
import { useToggle as flags1 } from './samples/flags-1'
import { useToggle as flags2 } from './samples/flags-2'
import { useToggle as flags3 } from './samples/flags-3'
import { useToggle as flags4 } from './samples/flags-4'
import { limitReducer as dropRight } from './samples/mistake-drop-right'
import { limitReducer as dropWrong } from './samples/mistake-drop-wrong'
import { Switch as EffectRight } from './samples/mistake-effect-right'
import { Switch as EffectWrong } from './samples/mistake-effect-wrong'
import { usePageToggle as optionRight } from './samples/mistake-option-right'
import { usePageToggle as optionWrong } from './samples/mistake-option-wrong'
import { TrialSwitch as SilentRight } from './samples/mistake-silent-right'
import { TrialSwitch as SilentWrong } from './samples/mistake-silent-wrong'
import { Switch as StaleRight } from './samples/mistake-stale-right'
import { Switch as StaleWrong } from './samples/mistake-stale-wrong'
import { Toppings } from './samples/multi-select'
import { TrialSwitch } from './samples/proposal-toggle'
import { Switch } from './samples/switch'
import { useToggle as basicToggle } from './samples/toggle-reducer'
import { useToggle as typedToggle } from './samples/typed-toggle'
import { Checkout } from './samples/wizard'
import { Switch as Recap } from './samples/recap'

const power = () => screen.getByRole('button', { name: /Power/ })
const isOn = () => power().getAttribute('aria-pressed') === 'true'
const click = (name: string | RegExp) => userEvent.click(screen.getByRole('button', { name }))

/** Toggles `times` times and lists whether it was on after each. */
function toggles(hook: () => { on: boolean; toggle: () => void }, times: number) {
  const { result } = renderHook(hook)
  return Array.from({ length: times }, () => { act(() => result.current.toggle()); return result.current.on })
}

describe('the problem', () => {
  test('the first version', () => expect(toggles(() => flags1(), 3)).toEqual([true, false, true]))
  test('a limit on clicks', () => expect(toggles(() => flags2({ maxClicks: 2 }), 3)).toEqual([true, false, false]))
  test('asking before turning off', () => expect(toggles(() => flags3({ canTurnOff: () => false }), 2)).toEqual([true, true]))
  test('a refused click uses up the limit, until a fourth option prevents it', () => {
    const refuseOnce = () => { let asked = 0; return () => asked++ > 0 }
    const three = refuseOnce()
    const four = refuseOnce()
    expect(toggles(() => flags3({ maxClicks: 2, canTurnOff: three }), 3)).toEqual([true, true, true])
    expect(toggles(() => flags4({ maxClicks: 2, canTurnOff: four, countRefused: false }), 3)).toEqual([true, true, false])
  })
})

describe('implementations', () => {
  test('one reducer holds every change', () => expect(toggles(() => basicToggle(), 3)).toEqual([true, false, true]))
  test('the caller’s rule limits the switch', async () => {
    render(<Switch />)
    const seen = []
    for (let i = 0; i < 4; i++) { await click('Power'); seen.push(isOn()) }
    expect(seen).toEqual([true, false, false, false])
  })
  test('every typed action works', () => {
    const { result } = renderHook(() => typedToggle())
    act(() => result.current.set(true))
    expect(result.current).toMatchObject({ on: true, clicks: 0 })
    act(() => result.current.toggle())
    expect(result.current).toMatchObject({ on: false, clicks: 1 })
    act(() => result.current.reset())
    expect(result.current).toMatchObject({ on: false, clicks: 0 })
  })
  test('with proposals, the rule covers toggle and leaves reset alone', async () => {
    render(<TrialSwitch />)
    for (let i = 0; i < 3; i++) await click('Power')
    expect(isOn()).toBe(false)
    await click('Reset')
    await click('Power')
    expect(isOn()).toBe(true)
  })
  test('the menu stays open for several choices', async () => {
    render(<Toppings />)
    await click('Choose toppings')
    await click('Cheese')
    await click('Basil')
    expect(screen.getByRole('button', { name: 'Cheese, Basil' })).toHaveAttribute('aria-expanded', 'true')
    await click('Cheese')
    expect(screen.getAllByRole('button', { name: 'Basil' })[0]).toHaveAttribute('aria-expanded', 'true')
  })
  test('the checkout waits for an email address', async () => {
    render(<Checkout />)
    await click('Next')
    expect(screen.queryByText(/Payment/)).toBeNull()
    await userEvent.type(screen.getByRole('textbox', { name: 'Email' }), 'a@b.c')
    await click('Next')
    expect(screen.getByText(/Payment/)).toBeVisible()
  })
})

describe('mistakes', () => {
  // Loaded on its own, because changing the state in place damages the module for everyone.
  test('changing the state in place shows nothing, and spoils every other switch', async () => {
    vi.resetModules()
    const { Switch: Wrong } = await import('./samples/mistake-mutate-wrong')
    const { useToggle } = await import('./samples/typed-toggle')
    render(<Wrong />)
    await click('Power')
    expect(isOn()).toBe(false)
    expect(renderHook(() => useToggle()).result.current.on).toBe(true)
  })
  test('making a new state works', async () => {
    vi.resetModules()
    const { Switch: Right } = await import('./samples/mistake-mutate-right')
    const { useToggle } = await import('./samples/typed-toggle')
    render(<Right />)
    await click('Power')
    expect(isOn()).toBe(true)
    expect(renderHook(() => useToggle()).result.current.on).toBe(false)
  })
  test('a rule that drops other actions breaks reset', () => {
    const used = { on: true, clicks: 2 }
    expect(dropWrong(used, { type: 'reset' })).toEqual(used)
    expect(dropRight(used, { type: 'reset' })).toEqual({ on: false, clicks: 0 })
    for (const rule of [dropWrong, dropRight]) {
      expect(rule(used, { type: 'toggle' })).toEqual(used)
      expect(rule({ on: false, clicks: 0 }, { type: 'toggle' })).toEqual({ on: true, clicks: 1 })
    }
  })
  test.each([['in the reducer, it saves twice', EffectWrong, 2], ['in an effect, it saves once', EffectRight, 1]])('%s in Strict Mode', async (_, Component, times) => {
    const save = vi.fn()
    render(<StrictMode><Component save={save} /></StrictMode>)
    await click('Power')
    expect(save).toHaveBeenCalledTimes(times)
    expect(save).toHaveBeenCalledWith(true)
  })
  test.each([['read too soon, the message is wrong', StaleWrong, 'It is off'], ['worked out while rendering, it is right', StaleRight, 'It is on']])('%s', async (_, Component, message) => {
    render(<Component />)
    await click(/Power/)
    expect(isOn()).toBe(true)
    expect(power()).toHaveTextContent(message)
  })
  test('both page toggles start on after a reset', () => {
    for (const hook of [optionWrong, () => optionRight()]) {
      const { result } = renderHook(hook)
      act(() => result.current.reset())
      expect(result.current.on).toBe(true)
    }
  })
  test.each([['says nothing', SilentWrong, false], ['explains itself', SilentRight, true]])('a refused click %s', async (_, Component, explains) => {
    render(<Component />)
    for (let i = 0; i < 3; i++) await click('Power')
    expect(screen.queryByText('Your trial has ended.') !== null).toBe(explains)
  })
})

test('the recap works: the rule stops the switch after two clicks', async () => {
  render(<Recap />)
  await click('Power')
  expect(isOn()).toBe(true)
  for (let i = 0; i < 2; i++) await click('Power')
  expect(isOn()).toBe(false)
})
