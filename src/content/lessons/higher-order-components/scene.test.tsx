import { act, render, screen } from '@testing-library/react'
import { expect, test, vi } from 'vitest'
import { takeRuns } from '@/test/run-log'
import { CostumeCard } from './samples/costume-card-hook'
import { changeLeft } from './samples/shop'
import { ShopPage } from './samples/shop-page'
import { scene } from './scene'

vi.mock('react/jsx-dev-runtime', async (original) => (await import('@/test/run-log')).logRuns(original))
vi.mock('react/jsx-runtime', async (original) => (await import('@/test/run-log')).logRuns(original))

const claimed = (...ids: string[]) => ids.flatMap((id) => scene.steps.find((s) => s.id === id)!.runs!)

test('the page does what each step of the visualization says', () => {
  expect(takeRuns()).toEqual([])
  const { unmount } = render(<ShopPage />)
  expect(takeRuns()).toEqual(claimed('customer', 'price', 'stock', 'card'))
  expect(screen.getByText('Pirate: €180 a day, 3 left')).toBeInTheDocument()
  act(() => changeLeft('Pirate', -1))
  expect(takeRuns()).toEqual(claimed('hire'))
  expect(screen.getByText('Pirate: €180 a day, 2 left')).toBeInTheDocument()
  unmount()
  render(<CostumeCard id="Pirate" />)
  expect(screen.getByText('Pirate: €12 a day, 2 left')).toBeInTheDocument()
})
