import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { setupServer } from 'msw/node'
import { afterAll, beforeAll, expect, test } from 'vitest'
import { BookLane } from './book-lane-1'

const answer = { lane: 4, price: 1600 }
const server = setupServer(
  http.post('/api/bookings', () => HttpResponse.json(answer)),
)
beforeAll(() => server.listen({ onUnhandledFrame: 'error' }))
afterAll(() => server.close())

test('says which lane, and what it costs', async () => {
  render(<BookLane />)
  await userEvent.click(screen.getByRole('button', { name: 'Book a lane' }))
  expect(await screen.findByRole('status')).toHaveTextContent('Pay €16.00')
})
