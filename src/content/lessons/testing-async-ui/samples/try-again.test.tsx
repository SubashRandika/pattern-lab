import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { expect, test } from 'vitest'
import { FreeTimes } from './free-times'
import { server, startServer } from './server'

startServer()

test('says that it failed, and loads again when asked', async () => {
  const user = userEvent.setup()
  const fail = () => new HttpResponse(null, { status: 500 })
  server.use(http.get('/api/times', fail, { once: true }))
  render(<FreeTimes />)
  expect(await screen.findByRole('alert')).toHaveTextContent('The times did not load.')

  await user.click(screen.getByRole('button', { name: 'Try again' }))
  expect(await screen.findByText('09:30')).toBeVisible()
  expect(screen.queryByRole('alert')).not.toBeInTheDocument()
})

test('says that it failed when there is no connection', async () => {
  server.use(http.get('/api/times', () => HttpResponse.error()))
  render(<FreeTimes />)
  expect(await screen.findByRole('alert')).toBeVisible()
})
