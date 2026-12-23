import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'
import { SignUp } from './sign-up'

test('asks for a missing age, and saves nothing', async () => {
  const user = userEvent.setup()
  const save = vi.fn()
  render(<SignUp course={{ name: 'Beginners', places: 3 }} save={save} />)

  await user.type(screen.getByLabelText('Name'), 'Mia')
  await user.click(screen.getByRole('button', { name: 'Sign up' }))

  expect(screen.getByRole('alert')).toHaveTextContent('Enter the swimmer’s age.')
  expect(save).not.toHaveBeenCalled()
})

test('offers no sign-up when the course is full', () => {
  render(<SignUp course={{ name: 'Beginners', places: 0 }} save={() => {}} />)

  expect(screen.getByText('Beginners is full.')).toBeVisible()
  expect(screen.queryByRole('button', { name: 'Sign up' })).not.toBeInTheDocument()
})
