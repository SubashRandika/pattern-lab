import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'
import { Button } from './button'
import { Message, Progress } from './display'
import { Input } from './input'
import { LessonNav } from './lesson-nav'
import { Dialog, Tabs } from './overlays'

test('a button does not submit forms unless asked', () => {
  render(<Button>Save</Button>)
  expect(screen.getByRole('button')).toHaveAttribute('type', 'button')
})
test('a loading button cannot be pressed and says it is busy', async () => {
  const press = vi.fn()
  render(<Button loading onClick={press}>Save</Button>)
  await userEvent.click(screen.getByRole('button'))
  expect(press).not.toHaveBeenCalled()
  expect(screen.getByRole('button')).toHaveAttribute('aria-busy', 'true')
})
test('an input is labelled, and its error is announced with it', () => {
  render(<Input label="Name" error="Enter a name." />)
  const input = screen.getByRole('textbox', { name: 'Name' })
  expect(input).toBeInvalid()
  expect(input).toHaveAccessibleDescription('Error: Enter a name.')
})
test('progress reports its value', () => {
  render(<Progress label="Sections" value={4} max={9} />)
  expect(screen.getByRole('progressbar', { name: 'Sections' })).toHaveAttribute('aria-valuenow', '4')
})
test('an error message interrupts, other messages do not', () => {
  render(<><Message kind="error" title="Broken">x</Message><Message kind="empty" title="Empty">x</Message></>)
  expect(screen.getByRole('alert')).toHaveTextContent('Broken')
  expect(screen.getByRole('status')).toHaveTextContent('Empty')
})
test('lesson navigation marks the current section and reports a choice', async () => {
  const choose = vi.fn()
  render(<LessonNav current="a" onSelect={choose} sections={[{ id: 'a', title: 'First', done: true }, { id: 'b', title: 'Second', done: false }]} />)
  expect(screen.getByRole('button', { name: /First/ })).toHaveAttribute('aria-current', 'step')
  await userEvent.click(screen.getByRole('button', { name: /Second/ }))
  expect(choose).toHaveBeenCalledWith('b')
})
test('lesson navigation says which sections are complete', () => {
  render(<LessonNav current="a" onSelect={() => {}} sections={[{ id: 'a', title: 'First', done: true }, { id: 'b', title: 'Second', done: false }]} />)
  expect(screen.getByRole('button', { name: 'First, completed' })).toBeVisible()
  expect(screen.getByRole('button', { name: 'Second, not completed' })).toBeVisible()
})
test('tabs move with the arrow keys', async () => {
  render(<Tabs label="Example" items={[{ id: 'a', label: 'A', content: 'Content A' }, { id: 'b', label: 'B', content: 'Content B' }]} />)
  await userEvent.click(screen.getByRole('tab', { name: 'A' }))
  await userEvent.keyboard('{ArrowRight}')
  expect(screen.getByText('Content B')).toBeVisible()
})
test('a dialog closes with Escape and returns focus', async () => {
  render(<Dialog title="Title" trigger={<button>Open</button>}>Body</Dialog>)
  await userEvent.click(screen.getByRole('button', { name: 'Open' }))
  expect(screen.getByRole('dialog', { name: 'Title' })).toBeVisible()
  await userEvent.keyboard('{Escape}')
  expect(screen.queryByRole('dialog')).toBeNull()
  expect(screen.getByRole('button', { name: 'Open' })).toHaveFocus()
})
