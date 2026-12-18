import { act, fireEvent, render, screen } from '@testing-library/react'
import { Component, type ReactNode } from 'react'
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import { RenameForm as Basic } from './samples/basic'
import { renameChannel } from './samples/channels'
import { MuteButton } from './samples/mute'
import { RenameForm as Rename1 } from './samples/rename-1'
import { RenameForm } from './samples/rename'
import { RenameForm as Recap } from './samples/recap'
import { ChannelSettings } from './samples/settings'
import { RenameForm as ThrownWrong } from './samples/mistake-thrown-wrong'
import { RenameForm as ThrownRight } from './samples/mistake-thrown-right'
import { RenameForm as TypedWrong } from './samples/mistake-typed-wrong'
import { RenameForm as TypedRight } from './samples/mistake-typed-right'
import { RenameForm as OutsideWrong } from './samples/mistake-outside-wrong'
import { RenameForm as OutsideRight } from './samples/mistake-outside-right'
import { RenameForm as SilentWrong } from './samples/mistake-silent-wrong'
import { RenameForm as SilentRight } from './samples/mistake-silent-right'
import { RenameForm as QuestionOrder } from './samples/question-order'
import { MuteButton as QuestionOutside } from './samples/question-outside'
import { App as StarterApp } from './samples/challenge/starter/app'

beforeEach(() => vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'Date'] }))
afterEach(() => { vi.useRealTimers(); vi.restoreAllMocks() })

async function after(ms: number) {
  for (let left = ms; left > 0; left -= 25) await act(() => vi.advanceTimersByTimeAsync(Math.min(25, left)))
}
/** Types a name into the field and presses Rename, inside an awaited act, as a person would. */
async function rename(name: string, field = screen.getByRole('textbox', { name: 'New name' }) as HTMLInputElement) {
  fireEvent.change(field, { target: { value: name } })
  await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'Rename' })) })
}
const heading = () => screen.getByRole('heading').textContent
const field = () => (screen.getByRole('textbox', { name: 'New name' }) as HTMLInputElement).value
const saying = () => screen.queryByRole('status')?.textContent ?? null

class Boundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? <p role="alert">Something went wrong.</p> : this.props.children }
}

describe('the server', () => {
  test('a taken name is an answer, and a very long name makes the server fail', async () => {
    const taken = renameChannel('random')
    await after(600)
    await expect(taken).resolves.toEqual({ ok: false, error: '#random is taken.' })
    const failing = renameChannel('a name that is far too long').catch((error: Error) => error.message)
    await after(3000)
    await expect(failing).resolves.toBe('The server did not answer')
  })
})

describe('the problem', () => {
  test('by hand: two quick renames end with the older one, and “Saving…” goes too early', async () => {
    render(<Rename1 />)
    await rename('design-team')
    await rename('design')
    await after(700)
    expect(heading()).toBe('#design')
    expect(screen.queryByText('Saving…')).toBeNull()
    await after(500)
    expect(heading()).toBe('#design-team')
  })
})

describe('implementations', () => {
  test('basic: the action receives the form, and its answer becomes the state', async () => {
    render(<Basic />)
    await rename('ops')
    expect(heading()).toBe('#general')
    await after(350)
    expect(heading()).toBe('#ops')
  })

  test('a button: useTransition runs an async function, and isPending lasts until it ends', async () => {
    render(<MuteButton />)
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'Mute' })) })
    expect(screen.getByRole('button')).toHaveTextContent('Saving…')
    await after(350)
    expect(screen.getByRole('button', { name: 'Unmute' })).toHaveAttribute('aria-pressed', 'true')
  })

  test('recommended: saving, then the new name', async () => {
    render(<RenameForm />)
    expect(saying()).toBe('')
    await rename('ops')
    expect(saying()).toBe('Saving…')
    await after(350)
    expect(heading()).toBe('#ops')
    expect(saying()).toBe('')
    expect(field()).toBe('')
  })

  test('recommended: a taken name shows the server’s answer, and keeps what was typed', async () => {
    render(<RenameForm />)
    await rename('random')
    await after(650)
    expect(screen.getByRole('alert')).toHaveTextContent('#random is taken.')
    expect(heading()).toBe('#general')
    expect(field()).toBe('random')
  })

  test('recommended: two quick renames run one after another, and the last one wins', async () => {
    render(<RenameForm />)
    await rename('design-team')
    await rename('design')
    await after(1150)
    expect(heading()).toBe('#general')
    expect(saying()).toBe('Saving…')
    await after(650)
    expect(heading()).toBe('#design')
    expect(saying()).toBe('')
  })

  test('real world: each form has its own action and its own saving message', async () => {
    render(<ChannelSettings />)
    await rename('ops', screen.getByRole('textbox', { name: 'New name' }) as HTMLInputElement)
    fireEvent.change(screen.getByRole('textbox', { name: 'Topic' }), { target: { value: 'Deploys' } })
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'Set topic' })) })
    expect(screen.getAllByRole('status').map((s) => s.textContent)).toEqual(['Saving…', 'Saving…'])
    await after(800)
    expect(screen.getByRole('heading')).toHaveTextContent('#ops')
    expect(screen.getByText('Topic: Deploys')).toBeInTheDocument()
  })

  test('the recap renames, and keeps what was typed when the name is taken', async () => {
    render(<Recap />)
    await rename('random')
    await after(650)
    expect(screen.getByRole('alert')).toHaveTextContent('#random is taken.')
    expect(field()).toBe('random')
  })

  test('the starter of the challenge runs in the playground', async () => {
    render(<StarterApp />)
    await rename('ops')
    await after(500)
    expect(heading()).toBe('#ops')
  })
})

describe('mistakes', () => {
  test('a taken name thrown: the error boundary replaces the form', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    render(<Boundary><ThrownWrong /></Boundary>)
    await rename('random')
    await after(650)
    expect(screen.getByRole('alert')).toHaveTextContent('Something went wrong.')
    expect(screen.queryByRole('textbox')).toBeNull()
    render(<ThrownRight />)
    await rename('random', screen.getByRole('textbox', { name: 'New name' }) as HTMLInputElement)
    await after(650)
    expect(screen.getAllByRole('alert').map((a) => a.textContent)).toContain('#random is taken.')
  })

  test('without defaultValue, the form empties the field although the name was taken', async () => {
    render(<TypedWrong />)
    await rename('random')
    await after(650)
    expect(field()).toBe('')
    expect(screen.getByRole('alert')).toHaveTextContent('#random is taken.')
  })

  test('with defaultValue from the state, what was typed stays', async () => {
    render(<TypedRight />)
    await rename('random')
    await after(650)
    expect(field()).toBe('random')
  })

  test('called outside a transition: isPending never becomes true, and React says so', async () => {
    const errors: string[] = []
    vi.spyOn(console, 'error').mockImplementation((message: unknown) => { errors.push(String(message)) })
    render(<OutsideWrong />)
    await rename('ops')
    await after(50)
    expect(screen.queryByText('Saving…')).toBeNull()
    expect(errors.join()).toContain('An async function with useActionState was called outside of a transition')
    await after(350)
    expect(heading()).toBe('#ops')
  })

  test('called in a transition: isPending is true while it runs', async () => {
    render(<OutsideRight />)
    await rename('ops')
    await after(50)
    expect(screen.getByText('Saving…')).toBeInTheDocument()
    await after(300) // An unfinished action would hold back the actions of later tests.
  })

  test('a saving message that a screen reader does not hear, and one that it does', async () => {
    render(<SilentWrong />)
    expect(screen.queryByRole('status')).toBeNull()
    await rename('ops')
    expect(screen.getByText('Saving…')).toBeInTheDocument()
    expect(screen.queryByRole('status')).toBeNull()
    await after(350)
    render(<SilentRight />)
    expect(screen.getByRole('status')).toBeEmptyDOMElement()
  })
})

describe('questions', () => {
  test('order: two quick renames end with the last one sent', async () => {
    render(<QuestionOrder />)
    await rename('design-team')
    await rename('design')
    await after(1800)
    expect(heading()).toBe('#design')
  })

  test('outside: the button never says “Saving…”', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    render(<QuestionOutside />)
    await act(async () => { fireEvent.click(screen.getByRole('button')) })
    await after(50)
    expect(screen.getByRole('button')).toHaveTextContent('Mute')
    await after(300)
  })
})
