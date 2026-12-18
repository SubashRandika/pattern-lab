import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { logRuns, takeRuns } from '@/test/run-log'
import { GardenPlanner } from './samples/use-planner'
import { scene } from './scene'

vi.mock('react/jsx-dev-runtime', (original) => logRuns(original))
vi.mock('react/jsx-runtime', (original) => logRuns(original))
beforeEach(() => { vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'Date'] }) })
afterEach(() => { vi.useRealTimers() })

const step = (id: string) => scene.steps.find((s) => s.id === id)!
/** What the diagram shows for a node after a step: its value stays until a later step changes it. */
const drawn = (id: string, node: string) => scene.steps.slice(0, scene.steps.findIndex((s) => s.id === id) + 1).findLast((s) => s.set?.[node]?.value !== undefined)!.set![node]!.value!
/** Moves time on in small steps, so that React renders after each timer, as in a browser. */
const wait = async (ms: number) => { for (let t = 0; t < ms; t += 100) await act(async () => { await vi.advanceTimersByTimeAsync(100) }) }

test('React runs what the visualization says, and the page shows what the hooks hand on', async () => {
  const log = vi.spyOn(console, 'log').mockImplementation(() => {})
  const keyListeners = vi.spyOn(window, 'addEventListener')
  const added = () => keyListeners.mock.calls.filter(([type]) => type === 'keydown').length
  const status = { saved: 'All saved', unsaved: 'Not saved yet', saving: 'Saving…' } as Record<string, string>
  const agrees = (id: string) => {
    expect(takeRuns()).toEqual(step(id).runs)
    expect(screen.getByText(/^In the bed/)).toHaveTextContent(`In the bed: ${drawn(id, 'plants') === 'nothing' ? 'nothing yet' : drawn(id, 'plants')}`)
    expect(screen.getByText(status[drawn(id, 'autosave')]!)).toBeInTheDocument()
  }

  render(<GardenPlanner gardenId="home" />)
  agrees('first')
  expect(added()).toBe(2)

  fireEvent.click(screen.getByRole('button', { name: 'Add Basil' }))
  fireEvent.click(screen.getByRole('button', { name: 'Add Carrot' }))
  agrees('add')

  await act(async () => { fireEvent.keyDown(window, { key: 'z', ctrlKey: true }) })
  agrees('undo')
  expect(added()).toBe(2)

  await wait(1900)
  expect(takeRuns()).toEqual([])
  await wait(100)
  agrees('pause')
  expect(log).not.toHaveBeenCalled()

  await wait(300)
  agrees('saved')
  expect(log.mock.calls).toEqual([['Saved home: Basil']])
  expect(added()).toBe(2)
})

test('every step claims what runs', () => expect(scene.steps.filter((s) => !s.runs)).toEqual([]))
