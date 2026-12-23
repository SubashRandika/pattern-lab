import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'
import { takeRuns } from '@/test/run-log'
import { HousekeepingScreen } from './samples/housekeeping'
import { RoomMenu } from './samples/room-menu'
import { ShiftContext } from './samples/shift'
import { scene } from './scene'

vi.mock('react/jsx-dev-runtime', async (original) => (await import('@/test/run-log')).logRuns(original))
vi.mock('react/jsx-runtime', async (original) => (await import('@/test/run-log')).logRuns(original))

const claimed = (id: string) => scene.steps.find((s) => s.id === id)!.runs
const more = (room: string) => screen.getByRole('button', { name: `More for room ${room}` })

test('the screen does what each step of the visualization says', async () => {
  const user = userEvent.setup()
  render(<HousekeepingScreen />)
  const panel = screen.getByRole('region', { name: 'Today’s rooms' })
  const row = more('104').closest('li')!
  const heard: string[] = []
  const onRow = () => heard.push('li')
  const onBody = () => heard.push('body')
  row.addEventListener('click', onRow)
  document.body.addEventListener('click', onBody)
  takeRuns()

  // More opens the menu: RoomMenu runs alone, and the <ul> goes to the end of the body.
  await user.click(more('104'))
  expect(takeRuns()).toEqual(claimed('open'))
  const ul = screen.getByRole('list', { name: 'Room 104' })
  expect(ul.parentElement).toBe(document.body)
  expect(document.body.lastElementChild).toBe(ul)
  expect(panel.contains(ul)).toBe(false)

  // A press outside: More and the menu do not contain it, and RoomMenu runs alone.
  await user.click(screen.getByRole('status'))
  expect(takeRuns()).toEqual(claimed('outside'))
  expect(document.body.contains(ul)).toBe(false)

  // A click on Mark clean: on the page it reaches the body and not the <li>; in React, it stops at the menu, and the shift reaches it.
  await user.click(more('104'))
  heard.length = 0
  await user.click(screen.getByRole('button', { name: 'Mark clean' }))
  expect(heard).toEqual(['body'])
  expect(screen.getByRole('status')).toHaveTextContent('Room 104: clean, by Ana')
  expect(screen.getByRole('status')).not.toHaveTextContent('is open')

  row.removeEventListener('click', onRow)
  document.body.removeEventListener('click', onBody)
})

test('when a row leaves with its menu open, React removes the menu from the body', async () => {
  const user = userEvent.setup()
  function List({ rooms }: { rooms: string[] }) {
    return <ShiftContext value="Ana"><ul>{rooms.map((room) => <li key={room}><RoomMenu room={room} onChoose={() => {}} /></li>)}</ul></ShiftContext>
  }
  const { rerender } = render(<List rooms={['103', '104']} />)
  await user.click(more('104'))
  const ul = screen.getByRole('list', { name: 'Room 104' })
  rerender(<List rooms={['103']} />)
  expect(document.body.contains(ul)).toBe(false)
})

test('steps that claim what runs are these', () =>
  expect(scene.steps.filter((s) => s.runs).map((s) => s.id)).toEqual(['open', 'outside']))
