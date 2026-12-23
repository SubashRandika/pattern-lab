import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { ScoreSheet } from './score-sheet'
import { ScoresContext } from './use-scores'

test('shows the bonus', () => {
  const fake = { totalOf: () => 60, score() {}, undo() {}, canUndo: true }
  render(<ScoresContext value={fake}><ScoreSheet players={['Ana']} /></ScoresContext>)
  expect(screen.getByText('Ana: 60')).toBeVisible()
})
