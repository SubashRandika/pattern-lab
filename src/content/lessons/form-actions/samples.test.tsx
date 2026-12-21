import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { startTransition, useRef, useState } from 'react'
import { requestFormReset, useFormStatus } from 'react-dom'
import { beforeEach, describe, expect, test, vi } from 'vitest'
import { ProposalForm as OneAction } from './samples/proposal-1'
import { ProposalForm as AllInState } from './samples/proposal-2'
import { ProposalForm } from './samples/proposal-form'
import { ProposalForm as Recap } from './samples/recap'
import { ProposalForm as WrongType } from './samples/question-type'
import { FormStatus } from './samples/form-status'
import { DraftButton, SendButton } from './samples/buttons'
import { server } from './samples/proposals'
import { TitleForm as StatusWrong } from './samples/mistake-status-wrong'
import { TitleForm as StatusRight } from './samples/mistake-status-right'
import { TitleForm as TwiceWrong } from './samples/mistake-twice-wrong'
import { TitleForm as TwiceRight } from './samples/mistake-twice-right'
import { AbstractForm as StateWrong } from './samples/mistake-state-wrong'
import { AbstractForm as StateRight } from './samples/mistake-state-right'
import { LevelForm as ChoiceWrong } from './samples/mistake-choice-wrong'
import { LevelForm as ChoiceRight } from './samples/mistake-choice-right'

beforeEach(() => {
  server.wait = 20
  server.sent.length = 0
  server.drafts.length = 0
})

const field = (label: string) => screen.getByLabelText(label) as HTMLInputElement
const button = (name: string | RegExp) => screen.getByRole('button', { name })
const chosen = () => (screen.getAllByRole('radio') as HTMLInputElement[]).filter((radio) => radio.checked).map((radio) => radio.value)
/** Types over what the field holds. user-event does not notice when a form is reset, and would add to the old text. */
async function write(user: ReturnType<typeof userEvent.setup>, label: string, text: string) {
  await user.clear(field(label))
  await user.type(field(label), text)
}
/** Lets the pretend server answer, and React finish the action. */
const answered = () => act(() => new Promise((resolve) => setTimeout(resolve, 60)))
/**
 * An action that waits until the test lets it finish, and records what it was given.
 * `finish` ends every call: an action left waiting would hold back the actions of every later test.
 */
function slowAction() {
  const calls: FormData[] = []
  const waiting: (() => void)[] = []
  const action = vi.fn(async (data: FormData) => {
    calls.push(data)
    await new Promise<void>((resolve) => { waiting.push(resolve) })
  })
  return { action, calls, finish: () => act(async () => { waiting.splice(0).forEach((resolve) => resolve()) }) }
}

describe('the problem', () => {
  test('one action with a flag: the button never says “Sending…”, and a second click sends again', async () => {
    const user = userEvent.setup()
    render(<OneAction />)
    await write(user, 'Title', 'Hooks in depth')
    await user.click(button('Submit the proposal'))
    expect(button('Submit the proposal')).toBeInTheDocument()
    await user.click(button('Submit the proposal'))
    await answered()
    expect(server.sent).toHaveLength(2)
  })

  test('saving a draft empties the form', async () => {
    const user = userEvent.setup()
    render(<OneAction />)
    await write(user, 'Title', 'Hooks in depth')
    await user.click(field('Advanced'))
    await user.click(button('Save draft'))
    await answered()
    expect(server.drafts).toEqual([{ title: 'Hooks in depth', abstract: '', level: 'Advanced' }])
    expect(field('Title')).toHaveValue('')
    expect(chosen()).toEqual(['Intermediate'])
  })

  test('fields in state: a draft keeps its text and loses its level, so the talk is sent at the wrong one; and the text stays after sending', async () => {
    const user = userEvent.setup()
    render(<AllInState />)
    await write(user, 'Title', 'Hooks in depth')
    await user.click(field('Advanced'))
    await user.click(button('Save draft'))
    await answered()
    expect(field('Title')).toHaveValue('Hooks in depth')
    expect(chosen()).toEqual(['Intermediate'])
    await user.click(button('Submit the proposal'))
    await answered()
    expect(server.sent).toEqual([{ title: 'Hooks in depth', abstract: '', level: 'Intermediate' }])
    expect(field('Title')).toHaveValue('Hooks in depth')
    await user.click(button('Start again'))
    expect(field('Title')).toHaveValue('')
  })
})

describe('useFormStatus', () => {
  test('a part inside the form is told: pending, the data, the method and the action', async () => {
    const user = userEvent.setup()
    const { action, finish } = slowAction()
    const seen: ReturnType<typeof useFormStatus>[] = []
    function Watch() {
      const status = useFormStatus()
      if (status.pending) seen.push(status)
      return null
    }
    render(<form action={action}><label>Title <input name="title" /></label><Watch /><FormStatus field="title" sending={(title) => `Sending “${title}”…`} /><button>Send</button></form>)
    await user.type(field('Title'), 'Hooks in depth')
    await user.click(button('Send'))
    expect(screen.getByRole('status')).toHaveTextContent('Sending “Hooks in depth”…')
    expect(seen.at(-1)!.data!.get('title')).toBe('Hooks in depth')
    expect(seen.at(-1)!.method).toBe('get')
    expect(seen.at(-1)!.action).toBe(action)
    await finish()
    expect(screen.getByRole('status')).toHaveTextContent('')
  })

  test('the part that renders the form is never told; a part inside it is', async () => {
    const user = userEvent.setup()
    const { action, finish } = slowAction()
    const { unmount } = render(<StatusWrong send={action} />)
    await user.click(button('Submit the proposal'))
    expect(action).toHaveBeenCalledTimes(1)
    expect(button('Submit the proposal')).toBeInTheDocument()
    await finish()
    unmount()
    const right = slowAction()
    render(<StatusRight send={right.action} />)
    await user.click(button('Submit the proposal'))
    expect(button('Sending…')).toHaveAttribute('aria-disabled', 'true')
    await right.finish()
    expect(button('Submit the proposal')).toHaveAttribute('aria-disabled', 'false')
  })
})

describe('two clicks', () => {
  test('React starts a form action again on a second click, before the first has ended; the button can ignore it', async () => {
    const user = userEvent.setup()
    const wrong = slowAction()
    const { unmount } = render(<TwiceWrong send={wrong.action} />)
    await user.click(button('Submit the proposal'))
    await user.click(button('Sending…'))
    expect(wrong.action).toHaveBeenCalledTimes(2)
    await wrong.finish()
    unmount()
    const right = slowAction()
    render(<TwiceRight send={right.action} />)
    await user.click(button('Submit the proposal'))
    await user.click(button('Sending…'))
    expect(right.action).toHaveBeenCalledTimes(1)
    expect(button('Sending…')).toHaveFocus()
    await right.finish()
  })
})

describe('a second button', () => {
  test('formAction runs instead of the form’s action, and a button’s name and value join the data', async () => {
    const user = userEvent.setup()
    const send = slowAction()
    const save = slowAction()
    render(<Recap send={send.action} save={save.action} />)
    await user.type(field('Title'), 'Hooks in depth')
    await user.click(button('Save draft'))
    expect(send.action).not.toHaveBeenCalled()
    expect(save.calls[0]!.get('title')).toBe('Hooks in depth')
    expect(button('Sending…')).toBeInTheDocument()
    await save.finish()
  })

  test('the pressed button says what is happening; the other only waits', async () => {
    const user = userEvent.setup()
    server.wait = 300
    render(<ProposalForm />)
    await user.type(field('Title'), 'Hooks in depth')
    await user.click(button('Save draft'))
    expect(button('Saving…')).toHaveAttribute('aria-disabled', 'true')
    expect(button('Submit the proposal')).toHaveAttribute('aria-disabled', 'true')
    await user.click(button('Submit the proposal'))
    await act(() => new Promise((resolve) => setTimeout(resolve, 700)))
    expect(server.drafts).toHaveLength(1)
    expect(server.sent).toHaveLength(0)
  })

  test('a button with type="button" sends nothing, even with a formAction', async () => {
    const user = userEvent.setup()
    const send = slowAction()
    const save = slowAction()
    render(<WrongType send={send.action} save={save.action} />)
    await user.click(button('Save draft'))
    expect(save.action).not.toHaveBeenCalled()
    expect(send.action).not.toHaveBeenCalled()
  })

  test('the form’s own button sends its name and value; a button with a function in formAction does not', async () => {
    const user = userEvent.setup()
    const send = slowAction()
    const save = slowAction()
    render(<form action={send.action}><label>Title <input name="title" /></label><SendButton /><DraftButton save={save.action} /></form>)
    await user.click(button('Save draft'))
    expect(button('Saving…')).toBeInTheDocument()
    expect(button('Submit the proposal')).toHaveAttribute('aria-disabled', 'true')
    expect(save.calls[0]!.has('button')).toBe(false)
    await save.finish()
    await user.type(field('Title'), 'Hooks{Enter}')
    expect(button('Sending…')).toBeInTheDocument()
    expect(send.calls[0]!.get('button')).toBe('send')
    await send.finish()
  })

  test('React keeps the name of a button whose formAction is a function, and says so', () => {
    const errors = vi.spyOn(console, 'error').mockImplementation(() => {})
    render(<form><button name="draft" value="yes" formAction={async () => {}}>Save draft</button></form>)
    expect(errors.mock.calls.flat().join(' ')).toContain('Cannot specify a "name" prop for a button that specifies a function as a formAction')
    errors.mockRestore()
  })
})

describe('what the reset empties', () => {
  test('after a proposal is sent, every field goes back to its default: empty text, and the level that was chosen', async () => {
    const user = userEvent.setup()
    render(<ProposalForm />)
    await user.type(field('Title'), 'Hooks in depth')
    await user.type(field('Abstract'), 'Rules, effects and custom hooks.')
    await user.click(field('Advanced'))
    await user.click(button('Submit the proposal'))
    await answered()
    expect(server.sent).toEqual([{ title: 'Hooks in depth', abstract: 'Rules, effects and custom hooks.', level: 'Advanced' }])
    expect(field('Title')).toHaveValue('')
    expect(field('Abstract')).toHaveValue('')
    expect(chosen()).toEqual(['Advanced'])
    expect(screen.getByText('Advanced talks last 45 minutes.')).toBeInTheDocument()
    expect(screen.getByRole('status')).toHaveTextContent('“Hooks in depth” is in. You will hear from us in March.')
  })

  test('after a draft, the reset brings back the draft, because it is the fields’ default value now', async () => {
    const user = userEvent.setup()
    render(<ProposalForm />)
    await user.type(field('Title'), 'Hooks in depth')
    await user.click(button('Save draft'))
    await answered()
    expect(field('Title')).toHaveValue('Hooks in depth')
    expect(screen.getByRole('status')).toHaveTextContent('Your draft is saved.')
    await user.click(button('Submit the proposal'))
    await answered()
    expect(server.sent).toHaveLength(1)
    expect(field('Title')).toHaveValue('')
  })

  test('Start again empties the form after a draft, in a transition, with no message in the console', async () => {
    const user = userEvent.setup()
    const errors = vi.spyOn(console, 'error')
    render(<ProposalForm />)
    await user.type(field('Title'), 'Hooks in depth')
    await user.click(button('Save draft'))
    await answered()
    await user.click(field('Beginner'))
    await user.click(button('Start again'))
    expect(field('Title')).toHaveValue('')
    expect(chosen()).toEqual(['Beginner'])
    expect(errors).not.toHaveBeenCalled()
    errors.mockRestore()
  })

  test('requestFormReset outside a transition logs an error, and still empties the form', async () => {
    const user = userEvent.setup()
    const errors = vi.spyOn(console, 'error').mockImplementation(() => {})
    function Form({ inTransition }: { inTransition: boolean }) {
      const form = useRef<HTMLFormElement>(null)
      const reset = () => (inTransition ? startTransition(() => requestFormReset(form.current!)) : requestFormReset(form.current!))
      return <form ref={form}><label>Title <input name="title" /></label><button type="button" onClick={reset}>Start again</button></form>
    }
    const { unmount } = render(<Form inTransition={false} />)
    await user.type(field('Title'), 'Hooks')
    await user.click(button('Start again'))
    expect(field('Title')).toHaveValue('')
    expect(errors.mock.calls.flat().join(' ')).toContain('requestFormReset was called outside a transition or action')
    unmount()
    errors.mockClear()
    render(<Form inTransition />)
    await user.type(field('Title'), 'Hooks')
    await user.click(button('Start again'))
    expect(field('Title')).toHaveValue('')
    expect(errors).not.toHaveBeenCalled()
    errors.mockRestore()
  })

  test('a field kept in state is not emptied by the reset; the action has to empty it', async () => {
    const user = userEvent.setup()
    const { unmount } = render(<StateWrong />)
    await user.type(field('Title'), 'Hooks in depth')
    await user.type(field('Abstract'), 'Rules and effects.')
    expect(screen.getByText('3 of 200 words')).toBeInTheDocument()
    await user.click(button('Submit the proposal'))
    await answered()
    expect(field('Title')).toHaveValue('')
    expect(field('Abstract')).toHaveValue('Rules and effects.')
    unmount()
    render(<StateRight />)
    await user.type(field('Abstract'), 'Rules and effects.')
    await user.click(button('Submit the proposal'))
    await answered()
    expect(field('Abstract')).toHaveValue('')
    expect(screen.getByText('0 of 200 words')).toBeInTheDocument()
  })

  test('a select kept in state falls back to its first option, while the state keeps the choice; a default brings both back together', async () => {
    const user = userEvent.setup()
    const { unmount } = render(<ChoiceWrong />)
    await user.selectOptions(field('Level'), 'Advanced')
    await user.click(button('Submit the proposal'))
    await answered()
    expect(field('Level')).toHaveValue('Beginner')
    expect(screen.getByText('Advanced talks last 45 minutes.')).toBeInTheDocument()
    await user.click(button('Submit the proposal'))
    await answered()
    expect(server.sent.map((proposal) => proposal.level)).toEqual(['Advanced', 'Beginner'])
    unmount()
    render(<ChoiceRight />)
    await user.selectOptions(field('Level'), 'Advanced')
    expect(screen.getByText('Advanced talks last 45 minutes.')).toBeInTheDocument()
    await user.click(button('Submit the proposal'))
    await answered()
    expect(field('Level')).toHaveValue('Intermediate')
    expect(screen.getByText('Intermediate talks last 30 minutes.')).toBeInTheDocument()
  })

  test('text, radios and checkboxes go back to the default last rendered; a select to the one it was first given', () => {
    const Form = ({ text, on }: { text: string; on: boolean }) => (
      <form>
        <label>Title <input defaultValue={text} /></label>
        <label>Abstract <textarea defaultValue={text} /></label>
        <label>Travel <input type="checkbox" defaultChecked={on} /></label>
        <label>Level <select defaultValue={text}><option>A</option><option>B</option><option>C</option></select></label>
      </form>
    )
    const { rerender } = render(<Form text="B" on />)
    rerender(<Form text="C" on={false} />)
    field('Title').form!.reset()
    expect(field('Title')).toHaveValue('C')
    expect(field('Abstract')).toHaveValue('C')
    expect(field('Travel')).not.toBeChecked()
    expect(field('Level')).toHaveValue('B')
  })

  test('a checkbox kept in state is unticked by the reset, and the state does not know', async () => {
    const user = userEvent.setup()
    function Form() {
      const [travel, setTravel] = useState(false)
      return <form action={async () => {}}><label>I need travel money <input type="checkbox" checked={travel} onChange={(e) => setTravel(e.target.checked)} /></label><p>{travel ? 'yes' : 'no'}</p><button>Send</button></form>
    }
    render(<Form />)
    await user.click(screen.getByRole('checkbox'))
    await user.click(button('Send'))
    await answered()
    expect(screen.getByRole('checkbox')).not.toBeChecked()
    expect(screen.getByText('yes')).toBeInTheDocument()
  })
})
