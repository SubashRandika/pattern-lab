import { act, fireEvent, render, screen } from '@testing-library/react'
import { expect, test, vi } from 'vitest'
import { takeRuns } from '@/test/run-log'
import { SightingsPage } from './samples/sightings-page'
import { TileMap } from './samples/tile-map'
import { scene } from './scene'

vi.mock('react/jsx-dev-runtime', async (original) => (await import('@/test/run-log')).logRuns(original))
vi.mock('react/jsx-runtime', async (original) => (await import('@/test/run-log')).logRuns(original))

const claimed = (id: string) => scene.steps.find((s) => s.id === id)!.runs
const press = (name: string) => fireEvent.click(screen.getByRole('button', { name }))
const marks = () => screen.queryAllByText(/^● /)

test('the page does what each step of the visualization says', () => {
  const setMarks = vi.spyOn(TileMap.prototype, 'setMarks'), destroy = vi.spyOn(TileMap.prototype, 'destroy')
  takeRuns()
  const { container } = render(<SightingsPage />)
  expect(takeRuns()).toEqual(claimed('mount'))
  const box = container.querySelector('.has-map')!
  expect(marks()).toHaveLength(3)
  expect(marks().every((mark) => box.contains(mark))).toBe(true)

  const heron = screen.getByText('● Heron')
  const before = heron.style.left
  act(() => press('Zoom in'))
  expect(takeRuns()).toEqual([])
  expect(claimed('zoom')).toBeUndefined()
  const zoomed = heron.style.left
  expect(zoomed).not.toBe(before)

  press('Report a bird')
  expect(takeRuns()).toEqual(claimed('report'))
  expect(marks()).toHaveLength(4)
  expect(screen.getByText('● Heron')).toBe(heron)
  expect(heron.style.left).toBe(zoomed)
  expect(setMarks).toHaveBeenCalledTimes(2)

  fireEvent.click(heron)
  expect(takeRuns()).toEqual(claimed('click'))
  expect(screen.getByRole('status')).toHaveTextContent('By the pond, 7:40')
  expect(setMarks).toHaveBeenCalledTimes(2)
  expect(destroy).not.toHaveBeenCalled()

  press('Hide the map')
  expect(takeRuns()).toEqual(claimed('leave'))
  expect(destroy).toHaveBeenCalledTimes(1)
  expect(marks()).toHaveLength(0)
  expect(screen.getByRole('status')).toHaveTextContent('By the pond, 7:40')
})

test('steps that claim what runs are these', () =>
  expect(scene.steps.filter((s) => s.runs).map((s) => s.id)).toEqual(['mount', 'report', 'click', 'leave']))
