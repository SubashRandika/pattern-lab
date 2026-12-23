import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'
import { ScoreSheet } from './score-sheet'
import { ScoresProvider } from './use-scores'

test('adds a score to its player, and takes it back', async () => {
  const user = userEvent.setup()
  render(<ScoreSheet players={['Ana', 'Ben']} />, { wrapper: ScoresProvider })

  await user.type(screen.getByLabelText('Points for Ben'), '8')
  await user.click(screen.getByRole('button', { name: 'Add for Ben' }))
  expect(screen.getByText('Ben: 8')).toBeVisible()
  expect(screen.getByText('Ana: 0')).toBeVisible()

  await user.click(screen.getByRole('button', { name: 'Undo' }))
  expect(screen.getByText('Ben: 0')).toBeVisible()
  expect(screen.getByRole('button', { name: 'Undo' })).toBeDisabled()
})
