import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { makeBooking } from './make-booking'
import { Ticket } from './ticket'

test('one player', () => {
  render(<Ticket booking={makeBooking({ players: 1 })} />)
  expect(screen.getByText(/1 player$/)).toBeVisible()
})

test('a big group comes early', () => {
  render(<Ticket booking={makeBooking({ players: 5 })} />)
  expect(screen.getByText(/come 10 minutes early/)).toBeVisible()
})
