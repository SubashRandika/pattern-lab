import { fireEvent, render, screen } from '@testing-library/react'
import { expect, test, vi } from 'vitest'
import { logged, logRuns, takeRuns } from '@/test/run-log'
import { ParcelPage } from './samples/parcel'
import { reported } from './samples/report'
import { scene } from './scene'

vi.mock('react/jsx-dev-runtime', (original) => logRuns(original))
vi.mock('react/jsx-runtime', (original) => logRuns(original))
vi.mock('./samples/report', async (original) => {
  const sent = await original<typeof import('./samples/report')>()
  return { ...sent, report: logged(sent.report) }
})

const step = (id: string) => scene.steps.find((s) => s.id === id)!
const alerts = () => screen.queryAllByRole('alert').map((a) => a.textContent)

test('React runs and shows what the visualization says', () => {
  vi.spyOn(console, 'error').mockImplementation(() => {})
  vi.spyOn(console, 'info').mockImplementation(() => {})

  render(<ParcelPage />)
  // One render: the steps “open” and “report” share it, in this order.
  expect(takeRuns()).toEqual([...step('open').runs!, ...step('report').runs!])
  expect(screen.getByText('Out for delivery, 14:00–16:00')).toBeInTheDocument()
  expect(screen.getByRole('figure', { name: 'Van' })).toBeInTheDocument()
  expect(alerts()).toEqual(['Suggestions are not available.Try again'])
  expect(reported.map((r) => r.message)).toEqual(["Cannot read properties of undefined (reading 'map')"])

  fireEvent.click(screen.getByRole('button', { name: 'Try again' }))
  expect(takeRuns()).toEqual(step('retry').runs)
  expect(alerts()).toEqual(['Suggestions are not available.Try again'])
  expect(reported).toHaveLength(2)

  fireEvent.click(screen.getByRole('button', { name: 'PX-2210' }))
  expect(takeRuns()).toEqual(step('another').runs)
  expect(screen.getByRole('region', { name: 'Suggestions' })).toBeInTheDocument()
  expect(alerts()).toEqual(['The map is not available.Try again'])
  expect(reported.at(-1)!.message).toBe('No position for this van')
})

test('every step claims what runs', () => expect(scene.steps.filter((s) => !s.runs)).toEqual([]))
