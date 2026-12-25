import { fireEvent, render, screen } from '@testing-library/react'
import { expect, test, vi } from 'vitest'
import { takeRuns } from '@/test/run-log'
import { looks } from './samples/button-class'
import { LaundryPage } from './samples/laundry-page'
import { scene } from './scene'

vi.mock('react/jsx-dev-runtime', async (original) => (await import('@/test/run-log')).logRuns(original))
vi.mock('react/jsx-runtime', async (original) => (await import('@/test/run-log')).logRuns(original))

const step = (id: string) => scene.steps.find((s) => s.id === id)!

test('the page does what each step of the visualization says', () => {
  expect(step('ask').set!.looks!.value).toBe(`${Object.values(looks).flatMap((answers) => Object.keys(answers)).length} classes`)

  takeRuns()
  render(<LaundryPage />)
  expect(takeRuns()).toEqual(step('ask').runs)
  expect(screen.getByRole('status')).toHaveTextContent('Washing')
  const stop = screen.getByRole('button', { name: 'Stop' })
  expect([...stop.classList]).toEqual(['button', 'tone-danger', 'size-small', 'stands-apart', 'below'])
  expect(step('page-class').set!.element!.value).toBe(`${stop.classList.length} classes`)

  fireEvent.click(stop)
  expect(takeRuns()).toEqual(step('stop').runs)
  expect(screen.getByRole('status')).toHaveTextContent('Ready')
  const start = screen.getByRole('button', { name: 'Start' })
  expect([...start.classList]).toEqual(['button', 'tone-main', 'size-medium'])
  expect(step('default').set!.element!.value).toBe(`${start.classList.length} classes`)
})
