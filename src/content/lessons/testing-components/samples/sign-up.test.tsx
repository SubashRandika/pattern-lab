import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'
import { SignUp } from './sign-up'

test('signs up a swimmer', async () => {
  const user = userEvent.setup()
  const save = vi.fn()
  render(<SignUp course={{ name: 'Beginners', places: 3 }} save={save} />)

  await user.type(screen.getByLabelText('Name'), 'Mia')
  await user.type(screen.getByLabelText('Age'), '7')
  await user.click(screen.getByRole('button', { name: 'Sign up' }))

  expect(screen.getByRole('status')).toHaveTextContent('Mia is signed up for Beginners.')
  expect(save).toHaveBeenCalledWith({ name: 'Mia', age: 7 })
})
