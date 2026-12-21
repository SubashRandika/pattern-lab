import { act, cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'
import { Crossword } from './samples/crossword'
import { pretendStorage } from './samples/storage'

const field = (name: RegExp) => screen.getByLabelText(name) as HTMLInputElement
const pause = () => act(() => new Promise((resolve) => setTimeout(resolve, 250)))
const across = /^1 across/

test('the puzzle and the storage do what each step of the visualization says', async () => {
  const storage = pretendStorage()
  const user = userEvent.setup()
  const open = () => { cleanup(); render(<Crossword storage={storage} delay={150} />) }

  // Typed: on the page, and not saved.
  open()
  await user.type(field(across), 'day')
  expect(field(across)).toHaveValue('DAY')
  expect(storage.values.crossword).toBeUndefined()

  // Saved, with its version.
  await pause()
  expect(storage.values.crossword).toBe('{"version":2,"answers":{"1a":"DAY"}}')

  // The next day.
  open()
  expect(field(across)).toHaveValue('DAY')

  // A save from an older app.
  storage.values.crossword = '["DAY","PEN",""]'
  open()
  expect(field(across)).toHaveValue('DAY')
  expect(field(/^2 down/)).toHaveValue('PEN')

  // Something else.
  storage.values.crossword = '{oops'
  open()
  expect(field(across)).toHaveValue('')

  // A storage that refuses: the letters stay, and the page says so.
  storage.full = true
  await user.type(field(/^3 across/), 'ice')
  await pause()
  expect(field(/^3 across/)).toHaveValue('ICE')
  expect(screen.getByRole('status')).toHaveTextContent('Not saved')
})
