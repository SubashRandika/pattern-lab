import { render, screen } from '@testing-library/react'
import { http, HttpResponse } from 'msw'
import { expect, test } from 'vitest'
import { FreeTimes } from './free-times'
import { server, startServer } from './server'

startServer()

test('shows the free times', async () => {
  render(<FreeTimes />)
  expect(await screen.findByText('09:30')).toBeVisible()
  expect(screen.getByText('11:00')).toBeVisible()
})

test('says that it is loading until the answer comes', async () => {
  const answer = Promise.withResolvers<void>()
  server.use(http.get('/api/times', async () => {
    await answer.promise
    return HttpResponse.json(['14:15'])
  }))
  render(<FreeTimes />)
  expect(screen.getByText('Loading times…')).toBeVisible()

  answer.resolve()
  expect(await screen.findByText('14:15')).toBeVisible()
  expect(screen.queryByText('Loading times…')).not.toBeInTheDocument()
})
