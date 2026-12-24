import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'
import { BoxOffice } from './box-office'

test('books a seat', async () => {
  render(<BoxOffice left={12} />)
  const pay = screen.getByRole('button', { name: 'Pay €24' })
  expect(pay).toBeVisible()
  await userEvent.click(pay)
  expect(screen.getByRole('status')).toHaveTextContent('booked')
})
