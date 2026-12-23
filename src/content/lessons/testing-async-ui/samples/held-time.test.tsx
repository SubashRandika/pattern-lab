import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { HeldTime } from './held-time'

beforeEach(() => { vi.useFakeTimers({ shouldAdvanceTime: true }) })
afterEach(() => { vi.useRealTimers() })

test('holds a time for five minutes, and then gives it back', async () => {
  const user = userEvent.setup()
  render(<HeldTime time="09:30" />)
  await user.click(screen.getByRole('button', { name: 'Hold 09:30' }))

  act(() => { vi.advanceTimersByTime(4 * 60_000) })
  expect(screen.getByRole('status')).toHaveTextContent('09:30 is held for you')

  act(() => { vi.advanceTimersByTime(60_000) })
  expect(screen.getByRole('button', { name: 'Hold 09:30' })).toBeVisible()
})
