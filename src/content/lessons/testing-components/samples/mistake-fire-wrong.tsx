import { fireEvent, render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { SignUp } from './sign-up'

test('takes a long name', () => {
  render(<SignUp course={{ name: 'Beginners', places: 3 }} save={() => {}} />)
  fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'Maximiliana Rose' } })
  fireEvent.change(screen.getByLabelText('Age'), { target: { value: '7' } })
  fireEvent.click(screen.getByRole('button', { name: 'Sign up' }))
  expect(screen.getByRole('status')).toHaveTextContent('Maximiliana Rose is signed up')
})
