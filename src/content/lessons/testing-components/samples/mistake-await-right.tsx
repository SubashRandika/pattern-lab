import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'
import { SignUp, type Swimmer } from './sign-up'

test('saves nothing without an age', async () => {
  const user = userEvent.setup()
  const saved: Swimmer[] = []
  const save = (swimmer: Swimmer) => saved.push(swimmer)
  render(<SignUp course={{ name: 'Beginners', places: 3 }} save={save} />)
  await user.click(screen.getByRole('button', { name: 'Sign up' }))
  expect(saved).toEqual([])
})
