import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterAll, beforeAll, expect, test } from 'vitest'
import { Board } from './samples/board'
import { installDialog, pressEscape } from './samples/challenge/spec'

let removeDialog = () => {}
beforeAll(() => { removeDialog = installDialog() })
afterAll(() => removeDialog())

const button = (name: string) => screen.getByRole('button', { name })
const card = (title: string) => screen.getByText(title).closest('article')

test('the focus goes where each step of the visualization says', async () => {
  const user = userEvent.setup()
  render(<Board />)

  // One press of Tab: “Add a card”, the one tool with tabIndex 0.
  await user.tab()
  expect(button('Add a card')).toHaveFocus()
  expect(button('Only mine')).toHaveAttribute('tabindex', '-1')

  // The arrows: “Hide Done” has tabIndex 0 now, and Tab out and back lands there.
  await user.keyboard('{ArrowRight}{ArrowRight}')
  expect(button('Hide Done')).toHaveFocus()
  expect(button('Hide Done')).toHaveAttribute('tabindex', '0')
  await user.tab()
  await user.tab({ shift: true })
  expect(button('Hide Done')).toHaveFocus()

  // The dialog opens: the focus is on the Title field.
  await user.keyboard('{Home}{Enter}')
  expect(screen.getByRole('dialog', { name: 'Add a card' })).toBeInTheDocument()
  expect(screen.getByLabelText('Title')).toHaveFocus()

  // Escape: closed, and the focus is back on “Add a card”.
  await pressEscape(user)
  expect(screen.queryByRole('dialog')).toBe(null)
  expect(button('Add a card')).toHaveFocus()

  // A card is added, and takes the focus.
  await user.keyboard('{Enter}')
  await user.type(screen.getByLabelText('Title'), 'Book the venue')
  await user.click(button('Add the card'))
  expect(card('Book the venue')).toHaveFocus()

  // A card is deleted: the focus is on the next card.
  await user.click(within(card('Write the release notes')!).getByRole('button', { name: 'Delete' }))
  expect(screen.queryByText('Write the release notes')).toBe(null)
  expect(card('Fix the login page')).toHaveFocus()
})
