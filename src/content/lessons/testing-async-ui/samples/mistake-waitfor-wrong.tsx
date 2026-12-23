import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'
import { BookTime } from './book-time'

test('books the time once', async () => {
  const user = userEvent.setup()
  const book = vi.fn(() => new Promise<void>((resolve) => setTimeout(resolve, 100)))
  render(<BookTime book={book} />)
  await waitFor(async () => {
    await user.click(screen.getByRole('button', { name: 'Book 09:30' }))
    expect(screen.getByRole('status')).toHaveTextContent('Booked')
  })
  expect(book).toHaveBeenCalledOnce()
})
