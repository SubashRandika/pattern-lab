import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { HeldTime } from './held-time'

beforeEach(() => { vi.useFakeTimers({ shouldAdvanceTime: true }) })
afterEach(() => { vi.useRealTimers() })

test('holds a time', async () => {
  const user = userEvent.setup()
  render(<HeldTime time="09:30" />)
  await user.click(screen.getByRole('button', { name: 'Hold 09:30' }))
  expect(screen.getByRole('status')).toHaveTextContent('09:30 is held for you')
})
