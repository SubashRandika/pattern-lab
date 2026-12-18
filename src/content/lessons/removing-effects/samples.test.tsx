import { act, fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Profiler, StrictMode, Suspense, use, useCallback, useState } from 'react'
import { afterEach, describe, expect, test, vi } from 'vitest'
import { logRuns, takeRuns } from '@/test/run-log'
import { App as FocusRight } from './samples/mistake-focus-right'
import { App as FocusWrong } from './samples/mistake-focus-wrong'
import { Today as LastRight } from './samples/mistake-last-right'
import { Today as LastWrong } from './samples/mistake-last-wrong'
import { Sets as LayoutRight } from './samples/mistake-layout-right'
import { Sets as LayoutWrong } from './samples/mistake-layout-wrong'
import { Session as LockRight } from './samples/mistake-lock-right'
import { Session as LockWrong } from './samples/mistake-lock-wrong'
import { PlanCard as MemoRight } from './samples/mistake-memo-right'
import { PlanCard as MemoWrong } from './samples/mistake-memo-wrong'
import { Stretches as RenderRight } from './samples/mistake-render-right'
import { Stretches as RenderWrong } from './samples/mistake-render-wrong'
import { Picker } from './samples/picker'
import { PlanPage } from './samples/plan-page'
import { fullBody, legs } from './samples/plans'
import { Plans as PlansDown } from './samples/plans-down'
import { Plans as PlansUp } from './samples/plans-up'
import { PlanPage as Playground } from './samples/playground'
import { afterSet, isOver, Workout as Typed } from './samples/progress'
import { Finish } from './samples/question-loop'
import { Rounds } from './samples/question-passes'
import { PlanPage as Recap } from './samples/recap'
import { starts } from './samples/reports'
import { Session } from './samples/session'
import type { Exercise, Plan } from './samples/types'
import { Workout } from './samples/workout'
import { Workout as Workout1 } from './samples/workout-1'
import { Workout as Workout2 } from './samples/workout-2'
import { Workout as Workout3 } from './samples/workout-3'

vi.mock('react/jsx-dev-runtime', (original) => logRuns(original))
vi.mock('react/jsx-runtime', (original) => logRuns(original))
afterEach(() => { vi.restoreAllMocks(); Reflect.deleteProperty(navigator, 'wakeLock') })

const done = (name = 'Done') => fireEvent.click(screen.getByRole('button', { name }))
const where = () => screen.queryByRole('heading')?.textContent + ', ' + screen.queryByText(/^Set/)?.textContent
const sets = (plan: Plan) => plan.exercises.reduce((sum, e) => sum + e.sets, 0)

/** Counts the passes that change the page. */
function counted(ui: React.ReactNode) {
  const passes: string[] = []
  const result = render(<Profiler id="count" onRender={() => passes.push(document.body.textContent ?? '')}>{ui}</Profiler>)
  return { passes, ...result }
}

/** A lock for the screen that counts what is held, as jsdom has none. */
function screenLock() {
  const held = new Set<number>()
  let last = 0
  Object.defineProperty(navigator, 'wakeLock', { configurable: true, value: { request: async () => { const id = ++last; held.add(id); return { release: async () => { held.delete(id) } } } } })
  return { held: () => held.size, requests: () => last }
}

describe('the problem', () => {
  test('1: an effect moves on, so the last set of an exercise changes the page twice, once with “Set 4 of 3”', () => {
    const { passes } = counted(<Workout1 plan={fullBody} />)
    done()
    done()
    passes.length = 0
    done()
    expect(passes).toHaveLength(2)
    expect(passes[0]).toContain('Set 4 of 3')
    expect(where()).toBe('Push-ups, Set 1 of 3')
    for (let i = 0; i < sets(fullBody) - 3; i++) done()
    expect(screen.getByText('Well done!')).toBeInTheDocument()
  })

  test('2: with three effects, the page is told once, if its function never changes', () => {
    const saved: string[] = []
    function Page() {
      const save = useCallback((name: string) => saved.push(name), [])
      return <Workout2 plan={fullBody} onFinish={save} />
    }
    render(<Page />)
    for (let i = 0; i < sets(fullBody); i++) done()
    expect(saved).toEqual(['Full body'])
  })

  test('3: another plan in the middle saves a workout that nobody did', () => {
    const saved: string[] = []
    const save = (name: string) => saved.push(name)
    const { rerender } = render(<Workout3 plan={fullBody} onFinish={save} />)
    for (let i = 0; i < 7; i++) done()
    expect(where()).toBe('Lunges, Set 2 of 2')
    rerender(<Workout3 plan={legs} onFinish={save} />)
    expect(screen.getByText('Well done!')).toBeInTheDocument()
    expect(saved).toEqual(['Legs'])
  })
})

describe('the handler does the whole step', () => {
  test('each click changes the page once, through a whole plan, and the page is told once', () => {
    const saved: string[] = []
    const { passes } = counted(<Workout plan={fullBody} onFinish={(name) => saved.push(name)} />)
    for (let i = 0; i < sets(fullBody); i++) {
      passes.length = 0
      done()
      expect(passes).toHaveLength(1)
    }
    expect(screen.getByText('Well done!')).toBeInTheDocument()
    expect(saved).toEqual(['Full body'])
  })

  test('a new function from the page at every render does no harm any more', () => {
    render(<PlanPage />)
    for (let i = 0; i < sets(fullBody); i++) done()
    expect(screen.getByText('Saved: Full body')).toBeInTheDocument()
  })

  test('a key starts again with another plan, and the choice keeps the focus', async () => {
    const user = userEvent.setup()
    render(<PlanPage />)
    for (let i = 0; i < 4; i++) done()
    expect(where()).toBe('Push-ups, Set 2 of 3')
    await user.selectOptions(screen.getByRole('combobox', { name: 'Plan' }), 'Legs')
    expect(where()).toBe('Squats, Set 1 of 4')
    expect(document.activeElement).toBe(screen.getByRole('combobox', { name: 'Plan' }))
  })

  test('a key lower down keeps the rest time and starts the sets again', async () => {
    const user = userEvent.setup()
    const { rerender } = render(<Session plan={fullBody} onFinish={() => {}} />)
    await user.selectOptions(screen.getByRole('combobox', { name: 'Rest between sets' }), '90')
    done()
    rerender(<Session plan={legs} onFinish={() => {}} />)
    expect(where()).toBe('Squats, Set 1 of 4')
    expect(screen.getByRole('combobox', { name: 'Rest between sets' })).toHaveValue('90')
  })

  test('the step is a function that knows nothing about React', () => {
    expect(afterSet(fullBody, { index: 0, done: 1 })).toEqual({ index: 0, done: 2 })
    expect(afterSet(fullBody, { index: 0, done: 2 })).toEqual({ index: 1, done: 0 })
    expect(afterSet(fullBody, { index: 4, done: 0 })).toEqual({ index: 4, done: 0 })
    expect(isOver(fullBody, { index: 3, done: 1 })).toBe(false)
    expect(isOver(fullBody, { index: 4, done: 0 })).toBe(true)
    const saved: string[] = []
    render(<Typed plan={legs} onFinish={(name) => saved.push(name)} />)
    for (let i = 0; i < sets(legs); i++) fireEvent.click(screen.getByRole('button'))
    expect(screen.getByText('Well done!')).toBeInTheDocument()
    expect(saved).toEqual(['Legs'])
  })

  test('the recap goes through a plan, and starts again for another', () => {
    const log = vi.spyOn(console, 'log').mockImplementation(() => {})
    const { rerender } = render(<Recap plan={legs} />)
    fireEvent.click(screen.getByRole('button'))
    expect(screen.getByRole('button')).toHaveTextContent('Squats: set 2 of 4')
    rerender(<Recap plan={fullBody} />)
    expect(screen.getByRole('button')).toHaveTextContent('Squats: set 1 of 3')
    rerender(<Recap plan={legs} />)
    for (let i = 0; i < sets(legs); i++) fireEvent.click(screen.getByRole('button'))
    expect(log.mock.calls).toEqual([['Saved']])
  })

  test('the playground runs Workout four times for the last click', () => {
    const log = vi.spyOn(console, 'log').mockImplementation(() => {})
    render(<Playground />)
    for (let i = 0; i < sets(fullBody) - 1; i++) done()
    log.mockClear()
    done()
    expect(log.mock.calls.map((c) => c.slice(1).join(' '))).toEqual(['Plank set 3', 'the end set 1', 'the end set 1', 'the end set 1'])
    expect(screen.getByText('Saved: Full body')).toBeInTheDocument()
  })
})

describe('data goes down', () => {
  const load = () => Promise.resolve([fullBody, legs])

  test('sent up from an effect, the page changes three times, and first says 0 plans above two', async () => {
    const { passes } = counted(<PlansUp load={load} />)
    passes.length = 0
    await act(async () => {})
    expect(passes).toEqual(['0 plansFull bodyLegs', '2 plansFull bodyLegs', '2 plansFull bodyLegs'])
  })

  test('loaded where it is needed, the list and the count arrive together', async () => {
    const { passes } = counted(<PlansDown load={load} />)
    passes.length = 0
    await act(async () => {})
    expect(passes).toEqual(['2 plansFull bodyLegs'])
  })
})

describe('a chain that follows the server', () => {
  test('each list waits for the one before, and an answer for another choice is ignored', async () => {
    const answers = new Map<string, (value: never) => void>()
    const later = <T,>(key: string) => new Promise<T>((resolve) => answers.set(key, resolve as (value: never) => void))
    const answer = (key: string, value: unknown) => act(async () => { answers.get(key)!(value as never) })
    const api = { exercises: (group: string) => later<string[]>(group), tip: (exercise: string) => later<string>(exercise) }
    const user = userEvent.setup()
    render(<Picker api={api} />)
    await answer('Legs', ['Squats', 'Lunges'])
    await user.selectOptions(screen.getByRole('combobox', { name: 'Exercise' }), 'Squats')
    await user.selectOptions(screen.getByRole('combobox', { name: 'Muscles' }), 'Back')
    await answer('Squats', 'Keep your back straight.')
    expect(screen.queryByText('Keep your back straight.')).toBeNull()
    expect(screen.getByRole('combobox', { name: 'Exercise' })).toHaveValue('')
    await answer('Back', ['Rows'])
    await user.selectOptions(screen.getByRole('combobox', { name: 'Exercise' }), 'Rows')
    await answer('Rows', 'Pull to your belly.')
    expect(screen.getByText('Pull to your belly.')).toBeInTheDocument()
  })

  test('the start of the app runs once, however many components import it', async () => {
    await import('./samples/app-start')
    await import('./samples/app-start')
    expect(starts).toEqual(['/'])
  })
})

describe('mistakes', () => {
  test('calling the page while rendering: React warns, and it is called again at each render', () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {})
    for (const [Stretches, calls] of [[RenderWrong, 6], [RenderRight, 1]] as const) {
      error.mockClear()
      let told = 0
      function Page() {
        const [count, setCount] = useState(0)
        // Stops after six times, so that the wrong version cannot run for ever.
        return <><p>{count} done</p><Stretches names={['Neck', 'Back']} onDone={() => { told++; if (told < 6) setCount(count + 1) }} /></>
      }
      const { unmount } = render(<Page />)
      fireEvent.click(screen.getByRole('button'))
      fireEvent.click(screen.getByRole('button'))
      expect(told).toBe(calls)
      expect(error.mock.calls.some((c) => String(c[0]).startsWith('Cannot update a component'))).toBe(Stretches === RenderWrong)
      unmount()
    }
  })

  test('useMemo counts a card three times before it is on the page; the effect counts it once, when it is there', async () => {
    for (const [PlanCard, expected] of [[MemoWrong, ['', 'Loading', 'Loading']], [MemoRight, ['LegsLoaded']]] as const) {
      const seen: string[] = []
      let ready!: () => void
      const waiting = new Promise<void>((resolve) => { ready = resolve })
      function Slow() { use(waiting); return <p>Loaded</p> }
      let unmount = () => {}
      await act(async () => { unmount = render(<Suspense fallback={<p>Loading</p>}><PlanCard name="Legs" track={() => seen.push(document.body.textContent ?? '')} /><Slow /></Suspense>).unmount })
      await act(async () => { ready(); await waiting })
      expect(seen).toEqual(expected)
      unmount()
    }
  })

  test('both count twice in Strict Mode during development, so that is not the difference', () => {
    for (const PlanCard of [MemoWrong, MemoRight]) {
      const seen: string[] = []
      const { unmount } = render(<StrictMode><PlanCard name="Arms" track={(event) => seen.push(event)} /></StrictMode>)
      expect(seen).toEqual(['Seen: Arms', 'Seen: Arms'])
      unmount()
    }
  })

  test('remembering the last exercise works, and runs the component twice', () => {
    const a: Exercise = { name: 'Squats', sets: 3 }
    const b: Exercise = { name: 'Lunges', sets: 2 }
    for (const [Today, runs] of [[LastWrong, ['Today', 'Sets', 'Sets']], [LastRight, ['Today', 'Sets']]] as const) {
      const { rerender, unmount } = render(<Today exercise={a} />)
      fireEvent.click(screen.getByRole('button'))
      takeRuns()
      rerender(<Today exercise={b} />)
      expect(takeRuns()).toEqual(runs)
      expect(screen.getByRole('button')).toHaveTextContent('Lunges: 0 of 2')
      unmount()
    }
  })

  test('a layout effect still changes the page twice for the last set; the handler once', () => {
    for (const [Sets, count] of [[LayoutWrong, 2], [LayoutRight, 1]] as const) {
      function Page() {
        const [index, setIndex] = useState(0)
        const exercises = [{ name: 'Squats', sets: 2 }, { name: 'Lunges', sets: 2 }]
        const next = useCallback(() => setIndex((i) => i + 1), [])
        return <><h2>{exercises[index]!.name}</h2><Sets exercise={exercises[index]!} onNext={next} /></>
      }
      const { passes, unmount } = counted(<Page />)
      fireEvent.click(screen.getByRole('button'))
      passes.length = 0
      fireEvent.click(screen.getByRole('button'))
      expect(passes).toHaveLength(count)
      expect(screen.getByRole('heading')).toHaveTextContent('Lunges')
      expect(screen.getByRole('button')).toHaveTextContent('Set 1 of 2')
      unmount()
    }
  })

  test('a key above the choice sends the focus to the start of the page', async () => {
    for (const [App, focused] of [[FocusWrong, 'BODY'], [FocusRight, 'SELECT']] as const) {
      const user = userEvent.setup()
      const { unmount } = render(<App />)
      await user.selectOptions(screen.getByRole('combobox', { name: 'Plan' }), 'Legs')
      expect(document.activeElement?.tagName).toBe(focused)
      expect(where()).toBe('Squats, Set 1 of 4')
      unmount()
    }
  })

  test('without an effect, leaving the page keeps the screen on', async () => {
    for (const [Session, after] of [[LockWrong, 1], [LockRight, 0]] as const) {
      const lock = screenLock()
      const user = userEvent.setup()
      const { unmount } = render(<Session />)
      await user.click(screen.getByRole('button', { name: 'Start' }))
      await act(async () => {})
      expect(lock.held()).toBe(1)
      unmount()
      await act(async () => {})
      expect(lock.held()).toBe(after)
    }
  })

  test('with an effect, Stop releases the lock and Start asks again', async () => {
    const lock = screenLock()
    const user = userEvent.setup()
    render(<LockRight />)
    await user.click(screen.getByRole('button', { name: 'Start' }))
    await user.click(screen.getByRole('button', { name: 'Stop' }))
    await act(async () => {})
    expect(lock.held()).toBe(0)
    await user.click(screen.getByRole('button', { name: 'Start' }))
    await act(async () => {})
    expect([lock.held(), lock.requests()]).toEqual([1, 2])
  })

  test('a browser that refuses the lock breaks nothing', async () => {
    Object.defineProperty(navigator, 'wakeLock', { configurable: true, value: { request: () => Promise.reject(new Error('Not allowed')) } })
    const user = userEvent.setup()
    const { unmount } = render(<LockRight />)
    await user.click(screen.getByRole('button', { name: 'Start' }))
    unmount()
    await act(async () => {})
  })
})

describe('questions', () => {
  test('one click runs Rounds three times', () => {
    render(<Rounds />)
    for (let i = 0; i < 29; i++) fireEvent.click(screen.getByRole('button'))
    expect(screen.getByRole('button')).toHaveTextContent('Round 3: 9 reps')
    takeRuns()
    fireEvent.click(screen.getByRole('button'))
    expect(takeRuns()).toEqual(['Rounds', 'Rounds', 'Rounds'])
    expect(screen.getByText('Over')).toBeInTheDocument()
  })

  test('a new function from the page at every render saves again and again, and React only warns', () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {})
    let told = 0
    function Page() {
      const [saved, setSaved] = useState(0)
      // The same page as in the question, stopped after 200 saves.
      return <><p>Saved {saved} times</p><Finish onFinish={() => { told++; if (told < 200) setSaved(saved + 1) }} /></>
    }
    render(<Page />)
    expect(told).toBe(200)
    expect(error.mock.calls.some((c) => String(c[0]).startsWith('Maximum update depth exceeded'))).toBe(true)
  })

  test('setting state while rendering, without a condition, stops with “Too many re-renders”', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    function Bad({ plan }: { plan: string }) {
      const [last, setLast] = useState('')
      setLast(plan)
      return <p>{last}</p>
    }
    expect(() => render(<Bad plan="Legs" />)).toThrow('Too many re-renders')
  })
})
