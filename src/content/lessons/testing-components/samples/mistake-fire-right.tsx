import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'
import { SignUp } from './sign-up'

test('takes a long name', async () => {
  const user = userEvent.setup()
  render(<SignUp course={{ name: 'Beginners', places: 3 }} save={() => {}} />)
  await user.type(screen.getByLabelText('Name'), 'Maximiliana Rose')
  await user.type(screen.getByLabelText('Age'), '7')
  await user.click(screen.getByRole('button', { name: 'Sign up' }))
  expect(screen.getByRole('status')).toHaveTextContent('Maximiliana Rose is signed up')
})
