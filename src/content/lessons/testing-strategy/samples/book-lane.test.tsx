import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { setupServer } from 'msw/node'
import { afterAll, afterEach, beforeAll, expect, test } from 'vitest'
import { BookLane } from './book-lane'
import { makeBooking } from './make-booking'

const booking = makeBooking({ lane: 7 })
const server = setupServer(
  http.post('/api/bookings', () => HttpResponse.json(booking)),
)
beforeAll(() => server.listen({ onUnhandledFrame: 'error' }))
afterEach(() => server.resetHandlers())
afterAll(() => server.close())

test('shows the price, and then the lane', async () => {
  render(<BookLane hour={16} />)
  await userEvent.selectOptions(screen.getByLabelText('Players'), '3')
  expect(screen.getByText('€15.00')).toBeVisible()
  await userEvent.click(screen.getByRole('button', { name: 'Book a lane' }))
  expect(await screen.findByRole('status')).toHaveTextContent('Lane 7')
})

test('says so when the booking failed', async () => {
  server.use(
    http.post('/api/bookings', () => new HttpResponse(null, { status: 500 })),
  )
  render(<BookLane hour={16} />)
  await userEvent.click(screen.getByRole('button', { name: 'Book a lane' }))
  expect(await screen.findByRole('alert')).toHaveTextContent('Call the desk')
})
