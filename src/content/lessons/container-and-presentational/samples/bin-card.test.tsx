import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { BinCard } from './bin-card'

test('says how full the bin is', () => {
  render(<BinCard kind="Glass" full={89} pickup="Monday" />)
  expect(screen.getByText('89% full')).toBeVisible()
})

test('sends people to us when the bin is full', () => {
  render(<BinCard kind="Glass" full={90} />)
  expect(screen.getByText('Full. Please ask us.')).toBeVisible()
  expect(screen.queryByText(/Emptied on/)).toBeNull()
})
