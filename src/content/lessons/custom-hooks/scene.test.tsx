import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { logRuns, takeRuns } from '@/test/run-log'
import { App } from './samples/use-flash'
import { scene } from './scene'

vi.mock('react/jsx-dev-runtime', (original) => logRuns(original))
vi.mock('react/jsx-runtime', (original) => logRuns(original))
beforeEach(() => { vi.useFakeTimers() })
afterEach(() => { vi.useRealTimers() })

const claimed = (id: string) => scene.steps.find((s) => s.id === id)!.runs ?? []
const wait = (ms: number) => act(() => { vi.advanceTimersByTime(ms) })

/** What the diagram says SaveButton shows after a step. */
const drawn = (id: string) => scene.steps.slice(0, scene.steps.findIndex((s) => s.id === id) + 1).findLast((s) => s.set?.save?.value !== undefined)!.set!.save!.value

test('React runs and shows what the visualization says', () => {
  render(<App />)
  const [save, copy] = screen.getAllByRole('button') as [HTMLElement, HTMLElement]
  const agrees = (id: string) => {
    expect(`says ${save.textContent}`).toBe(drawn(id))
    expect(copy).toHaveTextContent('Copy link')
    expect(takeRuns()).toEqual(claimed(id))
  }
  agrees('first')
  fireEvent.click(save)
  agrees('click')
  wait(1000)
  fireEvent.click(save)
  agrees('again')
  wait(1999)
  expect(takeRuns()).toEqual([])
  wait(1)
  agrees('done')
})

test('only the explanation claims that nothing runs', () => expect(scene.steps.filter((s) => !s.runs).map((s) => s.id)).toEqual(['own-state']))
