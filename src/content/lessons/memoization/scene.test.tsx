import { fireEvent, render, screen } from '@testing-library/react'
import { expect, test, vi } from 'vitest'
import { logMemo, logRuns, takeRuns } from '@/test/run-log'
import { Inbox } from './samples/inbox'
import { allMessages } from './samples/messages'
import { scene } from './scene'

vi.mock('react', (original) => logMemo(original))
vi.mock('react/jsx-dev-runtime', (original) => logRuns(original))
vi.mock('react/jsx-runtime', (original) => logRuns(original))

const step = (id: string) => scene.steps.find((s) => s.id === id)!
const row = (from: string) => screen.getByRole('button', { name: new RegExp(`^${from}:`) })
const current = (from: string) => row(from).closest('li')?.getAttribute('aria-current')

test('React runs what the visualization says', () => {
  render(<Inbox initial={allMessages.slice(0, 3)} locale="en-GB" />)
  expect(takeRuns()).toEqual(step('first').runs)
  expect(screen.getAllByText('(new)')).toHaveLength(2)
  expect(screen.getByText('Choose a message.')).toBeInTheDocument()

  fireEvent.click(row('Grace'))
  expect(takeRuns()).toEqual(step('grace').runs)
  expect(current('Grace')).toBe('true')
  expect(screen.getByRole('heading', { name: 'Slides for Monday' })).toBeInTheDocument()

  fireEvent.click(row('Alan'))
  expect(takeRuns()).toEqual(step('alan').runs)
  expect([current('Grace'), current('Alan')]).toEqual(['false', 'true'])
  expect(screen.getByRole('heading', { name: 'Chess club' })).toBeInTheDocument()

  fireEvent.click(screen.getByRole('button', { name: 'Archive: Ada, Lunch on Friday?' }))
  expect(takeRuns()).toEqual(step('archive').runs)
  expect(screen.queryByRole('button', { name: /^Ada:/ })).toBeNull()
})

test('every step claims what runs', () => expect(scene.steps.filter((s) => !s.runs)).toEqual([]))
