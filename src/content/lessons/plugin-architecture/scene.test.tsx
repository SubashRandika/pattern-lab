import { act, fireEvent, render, screen } from '@testing-library/react'
import { expect, test, vi } from 'vitest'
import { takeRuns } from '@/test/run-log'
import { air, soil } from './samples/makers'
import { Panel } from './samples/panel'
import { register } from './samples/registry'
import { scene } from './scene'

vi.mock('react/jsx-dev-runtime', async (original) => (await import('@/test/run-log')).logRuns(original))
vi.mock('react/jsx-runtime', async (original) => (await import('@/test/run-log')).logRuns(original))

const claimed = (id: string) => scene.steps.find((s) => s.id === id)!.runs

test('the panel does what each step of the visualization says', () => {
  vi.spyOn(console, 'error').mockImplementation(() => {})
  act(() => { register(air) })
  const { rerender } = render(<Panel readings={{ air: 24, soil: 31 }} />)
  expect(takeRuns()).toEqual(claimed('open'))
  let remove = () => {}
  act(() => { remove = register(soil) })
  expect(takeRuns()).toEqual(claimed('join'))
  expect(screen.getByText('Soil: 31.0 %')).toBeInTheDocument()

  rerender(<Panel readings={{ air: 24 }} />)
  expect(takeRuns()).toContain('SoilTile') // more than once: React tries again before it gives up
  expect(screen.getByText(/Soil does not work/)).toBeInTheDocument()
  expect(screen.getByText('Air: 24 °C')).toBeInTheDocument()

  fireEvent.click(screen.getByRole('button', { name: 'Open the roof' }))
  expect(takeRuns()).toEqual(claimed('roof'))
  act(remove)
  expect(takeRuns()).toEqual(claimed('leave'))
  expect(screen.queryByText(/Soil does/)).toBeNull()
})
