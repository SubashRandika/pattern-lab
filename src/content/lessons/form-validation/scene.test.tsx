import { act, fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'
import { EntryForm } from './samples/entry-form'
import { server } from './samples/server'

const field = (label: string) => screen.getByLabelText(label) as HTMLInputElement

test('the email field goes through the steps of the visualization', async () => {
  server.wait = 20
  server.received.length = 0
  const user = userEvent.setup()
  render(<EntryForm />)

  // The form opens: the empty email has an error, and nothing shows.
  expect(field('Email')).toHaveAttribute('aria-invalid', 'false')
  expect(screen.queryByText(/Enter/)).toBe(null)

  // Typing: still nothing.
  await user.type(field('Email'), 'ada')
  expect(screen.queryByText(/Enter/)).toBe(null)

  // Left: the message shows, and the field points to it.
  await user.tab()
  expect(field('Email')).toHaveAttribute('aria-invalid', 'true')
  expect(field('Email')).toHaveAccessibleDescription('Enter an email address such as name@example.com.')

  // Corrected: gone at once, while the field still has the focus.
  await user.click(field('Email'))
  await user.type(field('Email'), '@example.com')
  expect(field('Email')).toHaveFocus()
  expect(field('Email')).toHaveAttribute('aria-invalid', 'false')

  // Send, with no bib name: every message, nothing sent, the focus on the bib name.
  await user.type(field('Emergency phone'), '07700 900123')
  fireEvent.change(field('Date of birth'), { target: { value: '1990-06-01' } })
  await user.click(screen.getByRole('button', { name: 'Send my entry' }))
  expect(field('Name on your bib')).toHaveAccessibleDescription('Enter the name for your bib.')
  expect(field('Name on your bib')).toHaveFocus()
  expect(server.received).toEqual([])

  // The server: the name is taken, the message is at its field, and nothing typed is lost.
  await user.type(field('Name on your bib'), 'Speedy')
  expect(field('Name on your bib')).toHaveAttribute('aria-invalid', 'false')
  await user.click(screen.getByRole('button', { name: 'Send my entry' }))
  await act(() => new Promise((resolve) => setTimeout(resolve, 50)))
  expect(server.received).toHaveLength(1)
  expect(field('Name on your bib')).toHaveAccessibleDescription('Another runner has this name on their bib. Choose another.')
  expect(field('Email')).toHaveValue('ada@example.com')
  expect(field('Emergency phone')).toHaveValue('07700 900123')
})
