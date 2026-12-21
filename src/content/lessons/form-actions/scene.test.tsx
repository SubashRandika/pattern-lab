import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'
import { ProposalForm } from './samples/proposal-form'
import { server } from './samples/proposals'

const button = (name: string) => screen.getByRole('button', { name })
const title = () => screen.getByLabelText('Title')
const answered = () => act(() => new Promise((resolve) => setTimeout(resolve, server.wait + 200)))

test('the form does what each step of the visualization says', async () => {
  server.wait = 300
  const user = userEvent.setup()
  render(<ProposalForm />)
  await user.type(title(), 'Hooks')
  await user.click(screen.getByLabelText('Advanced'))

  // Submit, and both buttons are told; only the one pressed changes its text.
  const send = button('Submit the proposal')
  await user.click(send)
  expect(send).toHaveTextContent('Sending…')
  expect(button('Save draft')).toHaveAttribute('aria-disabled', 'true')

  // A second click is ignored.
  await user.click(send)
  await answered()
  expect(server.sent).toEqual([{ title: 'Hooks', abstract: '', level: 'Advanced' }])

  // The reset: the title is empty, and the level is the one chosen.
  expect(send).toHaveTextContent('Submit the proposal')
  expect(title()).toHaveValue('')
  expect(screen.getByLabelText('Advanced')).toBeChecked()

  // Save draft runs its own action, and nothing is sent.
  await user.clear(title())
  await user.type(title(), 'Effects')
  const save = button('Save draft')
  await user.click(save)
  expect(save).toHaveTextContent('Saving…')
  expect(send).toHaveTextContent('Submit the proposal')
  await answered()
  expect(server.sent).toHaveLength(1)
  expect(server.drafts).toEqual([{ title: 'Effects', abstract: '', level: 'Advanced' }])

  // The same reset brings the draft back.
  expect(title()).toHaveValue('Effects')
  expect(screen.getByLabelText('Advanced')).toBeChecked()
})
