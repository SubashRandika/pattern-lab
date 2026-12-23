import { act, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { takeRuns } from '@/test/run-log'
import { installObservers } from './observer-stand-in'
import { LongReadPage } from './samples/long-read'
import { sections } from './samples/sections'
import { scene } from './scene'

vi.mock('react/jsx-dev-runtime', async (original) => (await import('@/test/run-log')).logRuns(original))
vi.mock('react/jsx-runtime', async (original) => (await import('@/test/run-log')).logRuns(original))

const claimed = (id: string) => scene.steps.find((s) => s.id === id)!.runs
let observers: ReturnType<typeof installObservers>
beforeEach(() => { observers = installObservers() })
afterEach(() => observers.restore())

test('the page does what each step of the visualization says', async () => {
  const three = sections.slice(0, 3)
  let arrive!: (loaded: typeof sections) => void
  const load = () => new Promise<typeof sections>((resolve) => { arrive = resolve })
  const { unmount } = render(<LongReadPage load={load} />)
  takeRuns()

  // The sections arrive: the page and the contents run, and one observer watches all three.
  await act(async () => arrive(three))
  expect(takeRuns()).toEqual(claimed('arrive'))
  expect(observers.made).toHaveLength(1)
  expect(observers.observed()).toBe(3)
  expect(observers.watched()).toBe(3)

  // The reader scrolls: the observer reports #maps, and the contents marks it.
  act(() => observers.report(document.getElementById('maps')!))
  expect(takeRuns()).toEqual(claimed('report'))
  expect(screen.getByRole('link', { name: 'Maps in a small brain' })).toHaveAttribute('aria-current', 'true')

  // Nothing starts again: no new observer, and no section handed over twice.
  expect(observers.made).toHaveLength(1)
  expect(observers.observed()).toBe(3)

  // The article leaves: every section is taken away.
  unmount()
  expect(observers.watched()).toBe(0)
})

test('steps that claim what runs are these', () =>
  expect(scene.steps.filter((s) => s.runs).map((s) => s.id)).toEqual(['arrive', 'report']))
