import { act, fireEvent, render, renderHook, screen } from '@testing-library/react'
import { useState } from 'react'
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import { logRuns, takeRuns } from '@/test/run-log'
import { GardenPlanner as ClockRight } from './samples/mistake-clock-right'
import { GardenPlanner as ClockWrong } from './samples/mistake-clock-wrong'
import { GardenPlanner as EverythingRight } from './samples/mistake-everything-right'
import { GardenPlanner as EverythingWrong } from './samples/mistake-everything-wrong'
import { GardenPlanner as FieldRight } from './samples/mistake-field-right'
import { GardenPlanner as FieldWrong } from './samples/mistake-field-wrong'
import { GardenPlanner as InsideRight } from './samples/mistake-inside-right'
import { GardenPlanner as InsideWrong } from './samples/mistake-inside-wrong'
import { GardenPlanner as LinesRight } from './samples/mistake-lines-right'
import { GardenPlanner as LinesWrong } from './samples/mistake-lines-wrong'
import { GardenPlanner as StaleRight } from './samples/mistake-stale-right'
import { GardenPlanner as StaleWrong } from './samples/mistake-stale-wrong'
import { MyGardens } from './samples/my-gardens'
import { GardenPlanner as Planner } from './samples/planner'
import { GardenPlanner as Planner1 } from './samples/planner-1'
import { GardenPlanner as Planner2 } from './samples/planner-2'
import { GardenPlanner as Planner3 } from './samples/planner-3'
import { Notes } from './samples/question-clock'
import { GardenPlanner as Recap } from './samples/recap'
import { useAutosave } from './samples/use-autosave-event'
import { useHistory } from './samples/use-history'
import { useNow } from './samples/use-now'
import { GardenPlanner as Named } from './samples/use-planner'

vi.mock('react/jsx-dev-runtime', (original) => logRuns(original))
vi.mock('react/jsx-runtime', (original) => logRuns(original))
beforeEach(() => { vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'Date'] }) })
afterEach(() => { vi.useRealTimers() })

/** Moves time on in small steps, so that React renders after each timer, as in a browser. */
const wait = async (ms: number) => { for (let t = 0; t < ms; t += 100) await act(async () => { await vi.advanceTimersByTimeAsync(100) }) }
const add = (seed: string) => fireEvent.click(screen.getByRole('button', { name: `Add ${seed}` }))
const press = (key: string, target: Element | Window = window) => act(async () => { fireEvent.keyDown(target, { key, ctrlKey: true }) })
const bed = () => screen.getByText(/^In the bed/).textContent
/** What the stand-in server wrote to the console. */
const saved = () => vi.mocked(console.log).mock.calls.map((call) => call[0])
beforeEach(() => { vi.spyOn(console, 'log').mockImplementation(() => {}) })

describe('the problem', () => {
  test('1: undo and redo, with buttons and with keys', async () => {
    render(<Planner1 />)
    add('Basil')
    add('Carrot')
    fireEvent.click(screen.getByRole('button', { name: 'Undo' }))
    expect(bed()).toBe('In the bed: Basil')
    await press('y')
    expect(bed()).toBe('In the bed: Basil, Carrot')
    await press('z')
    await press('z')
    expect(bed()).toBe('In the bed: nothing yet')
    expect(screen.getByRole('button', { name: 'Undo' })).toBeDisabled()
  })

  test('2: two seconds after the last change, the garden is saved', async () => {
    render(<Planner2 />)
    add('Basil')
    await wait(1000)
    add('Carrot')
    await wait(1900)
    expect(saved()).toEqual([])
    await wait(400)
    expect(saved()).toEqual(['Saved home: Basil, Carrot'])
    expect(screen.getByText('All saved')).toBeInTheDocument()
  })

  test('3: with a clock on the page, nothing is ever saved', async () => {
    render(<Planner3 />)
    add('Basil')
    await wait(10_000)
    expect(saved()).toEqual([])
    expect(screen.getByText('Not saved yet')).toBeInTheDocument()
  })

  test('the same clock does no harm when save keeps its identity', async () => {
    render(<Planner />)
    add('Basil')
    await wait(2400)
    expect(saved()).toEqual(['Saved home: Basil'])
    await wait(3000)
    expect(screen.getByText('Saved 3 s ago')).toBeInTheDocument()
  })
})

describe('what one hook hands to the next', () => {
  test('useHistory hands on functions that keep their identity', () => {
    const { result, rerender } = renderHook(() => useHistory(['Basil']))
    const first = result.current
    act(() => first.set(['Basil', 'Leek']))
    rerender()
    expect(result.current.value).toEqual(['Basil', 'Leek'])
    expect([result.current.set, result.current.undo, result.current.redo]).toEqual([first.set, first.undo, first.redo])
  })

  test('a named combination works the same, and each garden keeps its own', async () => {
    render(<><Named gardenId="home" /><Named gardenId="school" /></>)
    fireEvent.click(screen.getAllByRole('button', { name: 'Add Basil' })[0]!)
    fireEvent.click(screen.getAllByRole('button', { name: 'Add Tomato' })[1]!)
    await wait(2400)
    expect(saved().sort()).toEqual(['Saved home: Basil', 'Saved school: Tomato'])
  })

  test('a hook that receives save as an event saves with a clock, and with the newest function', async () => {
    const sent: string[] = []
    function Note({ to }: { to: string }) {
      const [text, setText] = useState('')
      const { status } = useAutosave(text, async (value) => { sent.push(`${to}: ${value}`) }, 1000)
      useNow(500)
      return <><textarea aria-label="Note" value={text} onChange={(event) => setText(event.target.value)} /><p>{status}</p></>
    }
    const { rerender } = render(<Note to="Sam" />)
    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'Water the basil' } })
    await wait(600)
    rerender(<Note to="Kim" />)
    await wait(600)
    expect(sent).toEqual(['Kim: Water the basil'])
    expect(screen.getByText('saved')).toBeInTheDocument()
  })

  test('a hook can wait for the one before it: no request for gardens until the user is known', async () => {
    let answerUser!: (user: { id: string; name: string }) => void
    const asked: string[] = []
    const api = {
      user: () => new Promise<{ id: string; name: string }>((resolve) => { answerUser = resolve }),
      gardens: async (userId: string) => { asked.push(userId); return ['Allotment', 'Balcony'] },
    }
    render(<MyGardens api={api} />)
    await act(async () => {})
    expect(screen.getByText('Loading…')).toBeInTheDocument()
    expect(asked).toEqual([])
    await act(async () => { answerUser({ id: 'u7', name: 'Ada' }) })
    expect(asked).toEqual(['u7'])
    expect(screen.getByRole('heading')).toHaveTextContent('Ada’s gardens')
    expect(screen.getAllByRole('listitem').map((li) => li.textContent)).toEqual(['Allotment', 'Balcony'])
  })

  test('the recap adds, saves and says so', async () => {
    render(<Recap />)
    fireEvent.click(screen.getByRole('button'))
    expect(screen.getByRole('button')).toHaveTextContent('1 planted, unsaved')
    await wait(2400)
    expect(screen.getByRole('button')).toHaveTextContent('1 planted, saved')
    expect(saved()).toEqual(['Saved home: Basil'])
  })
})

describe('mistakes', () => {
  test('a shortcut that leaves its function out of the list saves the first plants for ever', async () => {
    for (const [Planner, expected] of [[StaleWrong, 'Saved home: nothing'], [StaleRight, 'Saved home: Basil, Basil']] as const) {
      vi.mocked(console.log).mockClear()
      const { unmount } = render(<Planner />)
      fireEvent.click(screen.getByRole('button'))
      fireEvent.click(screen.getByRole('button'))
      await press('s')
      await wait(400)
      expect(saved()).toEqual([expected])
      unmount()
    }
  })

  test('a hook that calls useHistory itself gets a history of its own, and never saves', async () => {
    for (const [Planner, expected] of [[InsideWrong, []], [InsideRight, ['Saved home: Basil']]] as const) {
      vi.mocked(console.log).mockClear()
      const { unmount } = render(<Planner />)
      fireEvent.click(screen.getByRole('button'))
      expect(screen.getByRole('button')).toHaveTextContent(Planner === InsideWrong ? '1 planted, saved' : '1 planted, unsaved')
      await wait(2400)
      expect(saved()).toEqual(expected)
      unmount()
    }
  })

  test('a hook for every line does exactly what the direct calls do', async () => {
    for (const Planner of [LinesWrong, LinesRight]) {
      vi.mocked(console.log).mockClear()
      const { unmount } = render(<Planner />)
      fireEvent.click(screen.getByRole('button'))
      fireEvent.click(screen.getByRole('button'))
      await press('z')
      await wait(2400)
      expect(screen.getByRole('button')).toHaveTextContent('1 planted, saved')
      expect(saved()).toEqual(['Saved home: Basil'])
      unmount()
    }
  })

  test('a clock at the top runs every bed each second; in its own component, only itself', async () => {
    for (const [Planner, runs] of [[ClockWrong, ['GardenPlanner', 'Bed', 'Bed', 'Bed']], [ClockRight, ['SavedAgo']]] as const) {
      const { unmount } = render(<Planner />)
      takeRuns()
      await wait(1000)
      expect(takeRuns()).toEqual(runs)
      unmount()
    }
  })

  test('a shortcut on the window takes Ctrl+Z from the text field', async () => {
    for (const [Planner, inField] of [[FieldWrong, 'In the bed: nothing yet'], [FieldRight, 'In the bed: Basil']] as const) {
      const { unmount } = render(<Planner />)
      add('Basil')
      const field = screen.getByRole('textbox', { name: 'Note for the bed' })
      const event = new KeyboardEvent('keydown', { key: 'z', ctrlKey: true, bubbles: true, cancelable: true })
      await act(async () => { field.dispatchEvent(event) })
      expect(bed()).toBe(inField)
      expect(event.defaultPrevented).toBe(Planner === FieldWrong)
      await press('z', document.body)
      expect(bed()).toBe('In the bed: nothing yet')
      unmount()
    }
  })

  test('one hook with every job loses a plant that was added while it saved', async () => {
    for (const [Planner, after] of [[EverythingWrong, 'Basil: saved'], [EverythingRight, 'Basil, Carrot: unsaved']] as const) {
      const { unmount } = render(<Planner />)
      add('Basil')
      await wait(2100)
      add('Carrot')
      await wait(300)
      expect(screen.getByText(/:/)).toHaveTextContent(after)
      unmount()
    }
  })
})

describe('questions', () => {
  test('with a clock every half second, the notes are never sent', async () => {
    const send = vi.fn(async () => {})
    render(<Notes send={send} />)
    fireEvent.change(screen.getByRole('textbox', { name: 'Notes' }), { target: { value: 'Sow peas' } })
    await wait(10_000)
    expect(send).not.toHaveBeenCalled()
  })
})
