import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'

test('Pay works', async () => {
  const pay = vi.fn()
  render(
    <>
      <button onClick={pay}>Pay</button>
      <div style={{ position: 'fixed', inset: 0, background: 'white' }} />
    </>,
  )
  await userEvent.click(screen.getByRole('button', { name: 'Pay' }))
  expect(pay).toHaveBeenCalledTimes(1)
})
