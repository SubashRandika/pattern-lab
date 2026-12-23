import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { expect, test } from 'vitest'
import { FreeTimes } from './free-times'
import { server, startServer } from './server'

startServer()

test('loads again when asked', async () => {
  const user = userEvent.setup()
  server.use(http.get('/api/times', () => new HttpResponse(null, { status: 500 })))
  render(<FreeTimes />)
  await user.click(await screen.findByRole('button', { name: 'Try again' }))
  expect(await screen.findByText('09:30')).toBeVisible()
})
