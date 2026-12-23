import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'
import { SignUp, type Swimmer } from './sign-up'

const saved: Swimmer[] = []
const save = (swimmer: Swimmer) => saved.push(swimmer)

test('saves a swimmer', async () => {
  const user = userEvent.setup()
  render(<SignUp course={{ name: 'Beginners', places: 3 }} save={save} />)
  await user.type(screen.getByLabelText('Name'), 'Mia')
  await user.type(screen.getByLabelText('Age'), '7')
  await user.click(screen.getByRole('button', { name: 'Sign up' }))
  expect(saved).toEqual([{ name: 'Mia', age: 7 }])
})

test('saves nothing without an age', async () => {
  const user = userEvent.setup()
  render(<SignUp course={{ name: 'Beginners', places: 3 }} save={save} />)
  await user.click(screen.getByRole('button', { name: 'Sign up' }))
  expect(saved).toEqual([])
})
