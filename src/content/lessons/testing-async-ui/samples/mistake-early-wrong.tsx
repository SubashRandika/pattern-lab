import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { FreeTimes } from './free-times'
import { startServer } from './server'

startServer()

test('loads without an error', async () => {
  render(<FreeTimes />)
  expect(screen.queryByRole('alert')).not.toBeInTheDocument()
})
