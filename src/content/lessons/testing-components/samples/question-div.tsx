import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'

function Leave({ onLeave }: { onLeave(): void }) {
  return <div className="button" onClick={onLeave}>Leave the course</div>
}

test('has a way to leave', () => {
  render(<Leave onLeave={() => {}} />)
  expect(screen.getByRole('button', { name: 'Leave the course' })).toBeVisible()
})
