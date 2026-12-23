import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'
import { SignUp, type Swimmer } from './sign-up'

function open() {
  const saved: Swimmer[] = []
  const save = (swimmer: Swimmer) => saved.push(swimmer)
  render(<SignUp course={{ name: 'Beginners', places: 3 }} save={save} />)
  return { user: userEvent.setup(), saved }
}

test('saves a swimmer', async () => {
  const { user, saved } = open()
  await user.type(screen.getByLabelText('Name'), 'Mia')
  await user.type(screen.getByLabelText('Age'), '7')
  await user.click(screen.getByRole('button', { name: 'Sign up' }))
  expect(saved).toEqual([{ name: 'Mia', age: 7 }])
})

test('saves nothing without an age', async () => {
  const { user, saved } = open()
  await user.click(screen.getByRole('button', { name: 'Sign up' }))
  expect(saved).toEqual([])
})
