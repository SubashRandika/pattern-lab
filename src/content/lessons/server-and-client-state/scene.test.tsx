import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'
import { takeRuns } from '@/test/run-log'
import { server } from './samples/appointments'
import { PracticeBook } from './samples/practice-book'

vi.mock('react/jsx-dev-runtime', async (original) => (await import('@/test/run-log')).logRuns(original))
vi.mock('react/jsx-runtime', async (original) => (await import('@/test/run-log')).logRuns(original))

const answered = () => act(() => new Promise((resolve) => setTimeout(resolve, 90)))
const count = () => screen.getByRole('heading').textContent
const rows = () => screen.queryAllByRole('listitem').map((item) => item.textContent!.slice(0, 11).trim())
const parts = () => [...new Set(takeRuns())].filter((name) => /^Day|^BookProvider/.test(name)).sort()

test('the page and the server do what each step of the visualization says', async () => {
  server.wait = 20
  const user = userEvent.setup()
  render(<PracticeBook />)

  // Both parts want Monday: one request.
  expect(count()).toBe('Monday: loading…')
  expect(server.asked).toEqual(['Monday'])
  takeRuns()

  // One copy: both parts run and show it.
  await answered()
  expect(count()).toBe('Monday: 3 appointments')
  expect(rows()).toHaveLength(3)
  expect(parts()).toEqual(expect.arrayContaining(['DayHeader', 'DayList']))

  // Find a pet: only the page’s own state changes.
  await user.type(screen.getByLabelText('Find a pet'), 'mil')
  expect(rows()).toEqual(['09:30 Milo'])
  expect(server.asked).toHaveLength(1)
  expect(parts()).toEqual(['DayHeader', 'DayList', 'DayPage'])

  // The other desk: the server has 4, the copy still says 3.
  await user.click(screen.getByRole('button', { name: 'The other desk books Poppy' }))
  expect(server.book.filter((a) => a.day === 'Monday')).toHaveLength(4)
  expect(count()).toBe('Monday: 3 appointments')

  // A change, and the day is read again.
  await user.click(screen.getByRole('button', { name: 'Cancel Milo' }))
  await answered()
  expect(server.asked).toHaveLength(2)
  expect(count()).toBe('Monday: 3 appointments')
  expect(rows()).toEqual([])
  expect(screen.getByLabelText('Find a pet')).toHaveValue('mil')
  await user.clear(screen.getByLabelText('Find a pet'))
  expect(rows()).toEqual(['09:00 Biscu', '10:15 Peppe', '11:30 Poppy'])
})
