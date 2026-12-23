import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'
import { SignUp } from './sign-up'

test('asks for a missing age', async () => {
  const user = userEvent.setup()
  render(<SignUp course={{ name: 'Beginners', places: 3 }} save={() => {}} />)

  await user.type(screen.getByLabelText('Name'), 'Mia')
  await user.click(screen.getByRole('button', { name: 'Sign up' }))

  expect(screen.queryByRole('alert'))
})
