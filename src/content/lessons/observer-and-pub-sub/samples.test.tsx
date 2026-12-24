import { act, fireEvent, render, screen } from '@testing-library/react'
import { StrictMode, useEffect, useLayoutEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { beforeEach, describe, expect, test, vi, type MockInstance } from 'vitest'
import { get, signedOut } from './samples/api'
import { Bell } from './samples/bell'
import { startCounting } from './samples/count-events'
import { createBus } from './samples/create-bus'
import { createBus as createPlainBus } from './samples/challenge/wrong/stops-at-the-first-error'
import { createTabBus } from './samples/create-tab-bus'
import * as chainRight from './samples/mistake-chain-right'
import * as chainWrong from './samples/mistake-chain-wrong'
import { Counter as LeaveRight } from './samples/mistake-leave-right'
import { Counter as LeaveWrong } from './samples/mistake-leave-wrong'
import { Train as ParentRight } from './samples/mistake-parent-right'
import { Train as ParentWrong } from './samples/mistake-parent-wrong'
import { Barrier as ValueRight } from './samples/mistake-value-right'
import { Barrier as ValueWrong, trackTaken } from './samples/mistake-value-wrong'
import { Speedometer, tooFast } from './samples/question-spot'
import { Railway } from './samples/railway'
import * as recap from './samples/recap'
import { Railway as Track1 } from './samples/track-1'
import { Railway as Track2 } from './samples/track-2'
import { trainPassed } from './samples/track-events'
import { useListen } from './samples/use-listen'
import { listenToTrains, tellTrain } from './samples/with-event-target'

let log: MockInstance, errors: MockInstance
beforeEach(() => {
  log = vi.spyOn(console, 'log').mockImplementation(() => {})
  errors = vi.spyOn(console, 'error').mockImplementation(() => {})
})
const click = (name: string) => fireEvent.click(screen.getByRole('button', { name }))
const pass = (train = 'IC 7') => act(() => trainPassed.tell({ train }))
/** Runs `play`, and gives back the errors that reached the browser. */
function reported(play: () => void) {
  const found: unknown[] = []
  const listener = (event: ErrorEvent) => { event.preventDefault(); found.push(event.error) }
  window.addEventListener('error', listener)
  try { play() } finally { window.removeEventListener('error', listener) }
  return found
}

describe('the problem', () => {
  test('1: works, and the track knows both parts', () => {
    render(<Track1 />)
    click('IC 7 passes'); click('IC 7 passes')
    expect(screen.getByText('Bell: 2')).toBeInTheDocument()
    expect(screen.getByText('Log: IC 7, IC 7')).toBeInTheDocument()
  })
  test('2: the same train a second time rings no bell', () => {
    render(<Track2 />)
    click('IC 7 passes'); click('IC 7 passes')
    expect(log.mock.calls).toEqual([['Ding!']])
  })
})

describe('the bus', () => {
  test('who joins during an event does not hear that event', () => {
    const bus = createBus<number>(), heard: string[] = []
    const stop = bus.listen((n) => { heard.push(`a${n}`); stop(); bus.listen((m) => { heard.push(`b${m}`) }) })
    bus.tell(1); bus.tell(2)
    expect(heard).toEqual(['a1', 'b2'])
  })
  test('one that fails is reported, and the others hear the event', () => {
    const bus = createBus<number>(), heard: number[] = [], broken = new Error('broken')
    bus.listen(() => { throw broken })
    bus.listen((n) => { heard.push(n) })
    expect(reported(() => bus.tell(1))).toEqual([broken])
    expect(heard).toEqual([1])
  })
  test('with a plain loop, the error stops the rest and reaches the sender', () => {
    const bus = createPlainBus<number>(), next = vi.fn()
    bus.listen(() => { throw new Error('broken') })
    bus.listen(next)
    expect(() => bus.tell(1)).toThrow('broken')
    expect(next).not.toHaveBeenCalled()
  })
  test('it calls at once: when tell returns, everybody has reacted', () => {
    const bus = createBus<void>(), order: string[] = []
    bus.listen(() => { order.push('listener') })
    bus.tell()
    order.push('after')
    expect(order).toEqual(['listener', 'after'])
  })
})

test('EventTarget: heard, left, and one that fails does not stop the others', () => {
  const heard: string[] = []
  const stopBroken = listenToTrains(() => { throw new Error('broken') })
  const stop = listenToTrains((train) => { heard.push(train) })
  expect(reported(() => tellTrain('IC 7'))).toHaveLength(1)
  stopBroken(); stop()
  tellTrain('RE 2')
  expect(heard).toEqual(['IC 7'])
})

describe('the hook', () => {
  test('the bell rings with its newest setting, and joins once', () => {
    const listen = vi.spyOn(trainPassed, 'listen')
    render(<Bell />)
    pass()
    fireEvent.click(screen.getByRole('checkbox'))
    pass()
    expect(screen.getByText('DING ding')).toBeInTheDocument()
    expect(listen).toHaveBeenCalledTimes(1)
  })
  test('the recap has the same hook', () => {
    const bus = recap.createBus<string>(), heard: string[] = []
    const Part = ({ name }: { name: string }) => { recap.useListen(bus, (event) => { heard.push(`${name} ${event}`) }); return null }
    const { rerender, unmount } = render(<StrictMode><Part name="a" /></StrictMode>)
    rerender(<StrictMode><Part name="b" /></StrictMode>)
    bus.tell('1')
    unmount()
    bus.tell('2')
    expect(heard).toEqual(['b 1'])
  })
  test('the playground works in Strict Mode', () => {
    render(<StrictMode><Railway /></StrictMode>)
    click('IC 7 passes')
    expect(screen.getByText('DING')).toBeInTheDocument()
    expect(screen.getByText('IC 7')).toBeInTheDocument()
  })
  test('an event that a child tells in its effect does not reach its parent', () => {
    const play = (useParentEffect: typeof useEffect) => {
      const bus = createBus<string>(), heard: string[] = []
      const Child = () => { useEffect(() => bus.tell('ready')); return null }
      const Parent = () => { useParentEffect(() => bus.listen((event) => { heard.push(event) })); return <Child /> }
      render(<Parent />)
      return heard
    }
    expect(play(useEffect)).toEqual([])
    expect(play(useLayoutEffect)).toEqual(['ready'])
  })
})

test('an event of the DOM follows the page: from a portal it does not reach the React parent, and a click does', () => {
  const click = vi.fn(), own = vi.fn()
  const Page = () => {
    const [box, setBox] = useState<HTMLElement | null>(null)
    useEffect(() => { box?.addEventListener('passed', own) }, [box])
    return <div ref={setBox} onClick={click}>{createPortal(<button>In a portal</button>, document.body)}</div>
  }
  render(<Page />)
  const button = screen.getByRole('button')
  fireEvent.click(button)
  button.dispatchEvent(new CustomEvent('passed', { bubbles: true }))
  expect(click).toHaveBeenCalledTimes(1)
  expect(own).not.toHaveBeenCalled()
})

describe('mistakes', () => {
  test('a value as an event: a barrier that comes later is open while a train is there', () => {
    act(() => trackTaken.tell(true))
    const { unmount } = render(<ValueWrong />)
    expect(screen.getByText('The barrier is open')).toBeInTheDocument()
    act(() => trackTaken.tell(true))
    expect(screen.getByText('The barrier is closed')).toBeInTheDocument()
    unmount()
    render(<ValueRight trackTaken />)
    expect(screen.getByText('The barrier is closed')).toBeInTheDocument()
  })
  test('without leaving: one train counts twice in Strict Mode', () => {
    const { unmount } = render(<StrictMode><LeaveWrong /></StrictMode>)
    pass()
    expect(screen.getByText('2 trains')).toBeInTheDocument()
    unmount()
    render(<StrictMode><LeaveRight /></StrictMode>)
    pass()
    expect(screen.getByText('1 trains')).toBeInTheDocument()
  })
  test.each([['over a bus, both trains go fast', ParentWrong, ['IC 7: 80 Fast', 'RE 2: 80 Fast']], ['with a prop, only one', ParentRight, ['IC 7: 80 Fast', 'RE 2: 0 Fast']]])('%s', (_, Train, expected) => {
    render(<><Train name="IC 7" /><Train name="RE 2" /></>)
    fireEvent.click(screen.getAllByRole('button')[0]!)
    expect(screen.getAllByText(/80|0/).map((p) => p.textContent)).toEqual(expected)
  })
  test('a chain: without the bell, the lamp stays dark', () => {
    const { unmount } = render(<><chainWrong.Bell /><chainWrong.Lamp /></>)
    pass()
    expect(screen.getByText('The lamp is on')).toBeInTheDocument()
    unmount()
    const alone = render(<chainWrong.Lamp />)
    pass()
    expect(screen.getByText('The lamp is off')).toBeInTheDocument()
    alone.unmount()
    render(<chainRight.Lamp />)
    pass()
    expect(screen.getByText('The lamp is on')).toBeInTheDocument()
  })
})

describe('applications', () => {
  test('a request that is refused tells the page to sign in again', async () => {
    vi.stubGlobal('fetch', async (url: string) => new Response('', { status: url === '/secret' ? 401 : 200 }))
    const Page = () => { const [out, setOut] = useState(false); useListen(signedOut, () => setOut(true)); return <p>{out ? 'Please sign in' : 'Welcome'}</p> }
    render(<Page />)
    await act(async () => { await get('/open') })
    expect(screen.getByText('Welcome')).toBeInTheDocument()
    await act(async () => { await get('/secret') })
    expect(screen.getByText('Please sign in')).toBeInTheDocument()
    vi.unstubAllGlobals()
  })
  test('statistics count without a component', () => {
    const send = vi.fn()
    const stop = startCounting(send)
    pass(); stop(); pass()
    expect(send.mock.calls).toEqual([['train-passed']])
  })
  test('a bus for all tabs: heard here at once and once, and the hook takes it', () => {
    const sent: unknown[] = []
    vi.stubGlobal('BroadcastChannel', class { postMessage(event: unknown) { sent.push(event) } close() {} })
    const bus = createTabBus<string>('trains'), heard: string[] = []
    const Part = () => { useListen(bus, (event) => { heard.push(event) }); return null }
    render(<Part />)
    bus.tell('IC 7')
    expect([heard, sent]).toEqual([['IC 7'], ['IC 7']])
    vi.unstubAllGlobals()
  })
})

describe('questions', () => {
  test('who hears which train', async () => {
    await import('./samples/question-order')
    expect(log.mock.calls.flat()).toEqual(['Bell: RE 2', 'Log: RE 2', 'Log: S 5'])
  })
  test('telling while rendering: React stops an Effect Event, and warns about a plain listener', () => {
    const Lamp = () => { const [on, setOn] = useState(false); useListen(tooFast, () => setOn(true)); return <p>{on ? 'on' : 'off'}</p> }
    const { rerender, unmount } = render(<><Lamp /><Speedometer speed={50} /></>)
    const [error] = reported(() => rerender(<><Lamp /><Speedometer speed={120} /></>))
    expect(String(error)).toContain("useEffectEvent can't be called during rendering")
    expect(screen.getByText('off')).toBeInTheDocument()
    unmount()
    const Plain = () => { const [on, setOn] = useState(false); useEffect(() => tooFast.listen(() => setOn(true)), []); return <p>{on ? 'on' : 'off'}</p> }
    const plain = render(<><Plain /><Speedometer speed={50} /></>)
    errors.mockClear()
    plain.rerender(<><Plain /><Speedometer speed={120} /></>)
    expect(String(errors.mock.calls[0]![0])).toContain('Cannot update a component')
  })
})
