import { act, fireEvent, render, screen } from '@testing-library/react'
import { expect, test, vi } from 'vitest'
import { logged, logRuns, takeRuns } from '@/test/run-log'
import { Notes } from './samples/notes'
import { scene } from './scene'

vi.mock('react/jsx-dev-runtime', (original) => logRuns(original))
vi.mock('react/jsx-runtime', (original) => logRuns(original))

/** Counts how often the exporter's module is evaluated, which is once per download. */
const downloads = vi.hoisted(() => ({ count: 0 }))
vi.mock('./samples/pdf-export', async (original) => {
  downloads.count++
  const exporter = await original<typeof import('./samples/pdf-export')>()
  // React calls the component that lazy received directly, so it is logged here.
  const PdfExport = logged(exporter.PdfExport)
  return { ...exporter, PdfExport, default: PdfExport }
})

const step = (id: string) => scene.steps.find((s) => s.id === id)!
const status = () => screen.queryByRole('status')

test('React loads and shows what the visualization says', async () => {
  render(<Notes />)
  expect(takeRuns()).toEqual(step('first').runs)
  expect(downloads.count).toBe(0)

  fireEvent.change(screen.getByRole('textbox', { name: 'Note' }), { target: { value: 'Buy bread' } })
  takeRuns()

  fireEvent.click(screen.getByRole('button', { name: 'Export as PDF' }))
  expect(takeRuns()).toEqual(step('click').runs)
  expect(status()).toHaveTextContent('Loading the exporter…')
  expect(screen.getByRole('textbox', { name: 'Note' })).toHaveValue('Buy bread')

  await screen.findByRole('region', { name: 'Export' })
  expect(takeRuns()).toEqual(step('arrives').runs)
  expect(downloads.count).toBe(1)
  expect(status()).toBeNull()

  fireEvent.click(screen.getByRole('button', { name: 'Close' }))
  expect(takeRuns()).toEqual(step('close').runs)

  await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'Export as PDF' })) })
  expect(takeRuns()).toEqual(step('again').runs)
  expect(status()).toBeNull()
  expect(downloads.count).toBe(1)
})

test('every step claims what runs', () => expect(scene.steps.filter((s) => !s.runs)).toEqual([]))
