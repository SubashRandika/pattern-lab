import { render, screen } from '@testing-library/react'
import userEvent, { type UserEvent } from '@testing-library/user-event'
import { expect, test } from 'vitest'
import { ScoreSheet } from './score-sheet-1'

async function add(user: UserEvent, player: string, points: string) {
  await user.type(screen.getByLabelText(`Points for ${player}`), points)
  await user.click(screen.getByRole('button', { name: `Add for ${player}` }))
}

test('adds up two rounds', async () => {
  const user = userEvent.setup()
  render(<ScoreSheet players={['Ana', 'Ben']} />)
  await add(user, 'Ana', '50')
  await user.clear(screen.getByLabelText('Points for Ana'))
  await add(user, 'Ana', '20')
  expect(screen.getByText('Ana: 80')).toBeVisible()
})

test('keeps the players apart', async () => {
  const user = userEvent.setup()
  render(<ScoreSheet players={['Ana', 'Ben']} />)
  await add(user, 'Ana', '50')
  await add(user, 'Ben', '8')
  expect(screen.getByText('Ana: 60')).toBeVisible()
  expect(screen.getByText('Ben: 8')).toBeVisible()
})

test('takes back the last score', async () => {
  const user = userEvent.setup()
  render(<ScoreSheet players={['Ana', 'Ben']} />)
  await add(user, 'Ana', '50')
  await add(user, 'Ben', '8')
  await user.click(screen.getByRole('button', { name: 'Undo' }))
  expect(screen.getByText('Ana: 60')).toBeVisible()
  expect(screen.getByText('Ben: 0')).toBeVisible()
})
