import { Suspense } from 'react'
import { expect, test, vi } from 'vitest'
import { renderServer } from '@/test/render-server'
import { logRuns, takeRuns } from '@/test/run-log'
import ResortPage from './samples/resort-page'
import { scene } from './scene'

vi.mock('react/jsx-dev-runtime', (original) => logRuns(original))
vi.mock('react/jsx-runtime', (original) => logRuns(original))
vi.mock('next/server', () => ({ connection: async () => {} }))

test('each part runs once, on the server, and both start before anything has arrived', async () => {
  takeRuns()
  const { payload } = await renderServer(<Suspense><ResortPage /></Suspense>)
  expect(takeRuns()).toEqual(scene.steps.flatMap((step) => step.runs ?? []))
  // The title and both fallbacks first, then the lifts, then the snow.
  const order = ['Measuring the snow…', 'Asking the lifts…', 'Ridge chair', 'Summit'].map((text) => payload.indexOf(text))
  expect(order).toEqual([...order].sort((a, b) => a - b))
  expect(order[0]).toBeGreaterThan(-1)
})
