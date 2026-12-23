import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { FreeTimes } from './free-times'
import { startServer } from './server'

startServer()

test('shows the free times', async () => {
  render(<FreeTimes />)
  expect(await screen.findByText('09:30')).toBeVisible()
})
