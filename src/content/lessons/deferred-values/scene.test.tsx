import { Profiler } from 'react'
import { createRoot } from 'react-dom/client'
import { expect, test, vi } from 'vitest'
import { logRuns, takeRuns } from '@/test/run-log'
import { DictionaryPage } from './samples/dictionary'
import { scene } from './scene'

vi.mock('react', async (original) => (await import('@/test/run-log')).logMemo(original))
vi.mock('react/jsx-dev-runtime', (original) => logRuns(original))
vi.mock('react/jsx-runtime', (original) => logRuns(original))

const step = (id: string) => scene.steps.find((s) => s.id === id)!
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))
const three = [{ word: 'beach', meaning: 'sand by the sea' }, { word: 'bear', meaning: 'a large animal' }, { word: 'boat', meaning: 'it floats' }]

test('React runs what the visualization says, and never shows the entries for “b”', async () => {
  // A deferred value is about what React does between tasks, which act hides: this renders as a browser does.
  const act = globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
  act.IS_REACT_ACT_ENVIRONMENT = false
  const host = document.body.appendChild(document.createElement('div'))
  const lists: string[] = []
  const root = createRoot(host)
  root.render(<Profiler id="page" onRender={() => lists.push(host.querySelector('[aria-label="Words"]')?.textContent ?? '')}><DictionaryPage words={three} /></Profiler>)
  await wait(200)
  takeRuns()
  lists.length = 0
  const field = host.querySelector('input')!
  const type = (value: string) => {
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(field, value)
    field.dispatchEvent(new Event('input', { bubbles: true }))
  }

  type('b')
  expect(takeRuns()).toEqual(step('b').runs)
  expect(host.querySelector('[role="status"]')).toHaveTextContent('Looking up…')

  await new Promise<void>((resolve) => setTimeout(() => {
    expect(takeRuns()).toEqual(step('background').runs)
    type('be')
    expect(takeRuns()).toEqual(step('be').runs)
    resolve()
  }, 0))

  await wait(300)
  expect(takeRuns()).toEqual(step('again').runs)
  expect(lists).not.toContain('beach: sand by the seabear: a large animalboat: it floats')
  expect(lists.at(-1)).toBe('beach: sand by the seabear: a large animal')

  root.unmount()
  host.remove()
  act.IS_REACT_ACT_ENVIRONMENT = true
})

test('every step claims what runs', () => expect(scene.steps.filter((s) => !s.runs)).toEqual([]))
