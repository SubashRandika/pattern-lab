import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'
import { ScoreSheet } from './score-sheet'
import { ScoresProvider } from './use-scores'

test('shows the bonus', async () => {
  const user = userEvent.setup()
  render(<ScoreSheet players={['Ana']} />, { wrapper: ScoresProvider })
  await user.type(screen.getByLabelText('Points for Ana'), '50')
  await user.click(screen.getByRole('button', { name: 'Add for Ana' }))
  expect(screen.getByText('Ana: 60')).toBeVisible()
})
