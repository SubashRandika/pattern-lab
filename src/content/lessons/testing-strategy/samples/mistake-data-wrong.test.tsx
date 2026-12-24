import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { Ticket } from './ticket'

test('one player', () => {
  render(<Ticket booking={{ lane: 4, players: 1, price: 1600 }} />)
  expect(screen.getByText(/1 player$/)).toBeVisible()
})

test('a big group comes early', () => {
  render(<Ticket booking={{ lane: 9, players: 5, price: 4000 }} />)
  expect(screen.getByText(/come 10 minutes early/)).toBeVisible()
})
