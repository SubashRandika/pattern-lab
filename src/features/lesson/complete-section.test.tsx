import { fireEvent, render, screen } from '@testing-library/react'
import { expect, test, vi } from 'vitest'
import { CompleteButton } from './complete-section'

test('asks the learner to confirm they understood', () => {
  const complete = vi.fn()
  render(<CompleteButton done={false} onComplete={complete} />)
  fireEvent.click(screen.getByRole('button', { name: 'I understand this' }))
  expect(complete).toHaveBeenCalledTimes(1)
})
test('says when the section is complete', () => {
  render(<CompleteButton done onComplete={() => {}} />)
  expect(screen.getByRole('status')).toHaveTextContent('Section completed')
  expect(screen.queryByRole('button')).toBeNull()
})
