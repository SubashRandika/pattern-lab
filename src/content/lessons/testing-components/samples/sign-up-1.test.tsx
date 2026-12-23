import { fireEvent, render } from '@testing-library/react'
import { expect, test } from 'vitest'
import { SignUp } from './sign-up-1'

test('signs up a swimmer', () => {
  const { container } = render(<SignUp />)
  fireEvent.change(container.querySelector('.field-name')!, { target: { value: 'Mia' } })
  fireEvent.click(container.querySelector('.btn-blue')!)
  expect(container.querySelector('.message-ok')).not.toBeNull()
})
