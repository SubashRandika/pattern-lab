import { Profiler } from 'react'
import { createRoot } from 'react-dom/client'
import { expect, test, vi } from 'vitest'
import { logRuns, takeRuns } from '@/test/run-log'
import { PhotoLibrary } from './samples/library'
import { scene } from './scene'

vi.mock('react', async (original) => (await import('@/test/run-log')).logMemo(original))
vi.mock('react/jsx-dev-runtime', (original) => logRuns(original))
vi.mock('react/jsx-runtime', (original) => logRuns(original))

const step = (id: string) => scene.steps.find((s) => s.id === id)!
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))
const three = [{ id: 1, title: 'Beach at dawn' }, { id: 2, title: 'Boat at dusk' }, { id: 3, title: 'Castle at dawn' }]

test('React runs what the visualization says, and never shows the grid for “b”', async () => {
  // A transition is about what React does between tasks, which act hides: this renders as a browser does.
  const act = globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
  act.IS_REACT_ACT_ENVIRONMENT = false
  const host = document.body.appendChild(document.createElement('div'))
  const grids: string[] = []
  const root = createRoot(host)
  root.render(<Profiler id="page" onRender={() => grids.push(host.querySelector('[aria-label="Photos"]')?.textContent ?? '')}><PhotoLibrary photos={three} /></Profiler>)
  await wait(200)
  takeRuns()
  grids.length = 0
  const field = host.querySelector('input')!
  const type = (value: string) => {
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(field, value)
    field.dispatchEvent(new Event('input', { bubbles: true }))
  }

  type('b')
  expect(takeRuns()).toEqual(step('b').runs)
  expect(field.value).toBe('b')
  expect(host.querySelector('[role="status"]')).toHaveTextContent('Updating the photos…')

  await new Promise<void>((resolve) => setTimeout(() => {
    expect(takeRuns()).toEqual(step('transition').runs)
    type('be')
    expect(takeRuns()).toEqual(step('be').runs)
    expect(field.value).toBe('be')
    resolve()
  }, 0))

  await wait(300)
  expect(takeRuns()).toEqual(step('again').runs)
  expect(grids).not.toContain('Beach at dawnBoat at dusk')
  expect(grids.at(-1)).toBe('Beach at dawn')
  expect(host.querySelector('[role="status"]')).toBeEmptyDOMElement()

  root.unmount()
  host.remove()
  act.IS_REACT_ACT_ENVIRONMENT = true
})

test('every step claims what runs', () => expect(scene.steps.filter((s) => !s.runs)).toEqual([]))
