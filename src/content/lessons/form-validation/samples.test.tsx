import { act, fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, test, vi } from 'vitest'
import { EmailField as Typing } from './samples/entry-1'
import { EntryForm as OnSend } from './samples/entry-2'
import { EmailField } from './samples/email-field'
import { EntryForm } from './samples/entry-form'
import { checkEntry, emptyEntry, type Entry } from './samples/rules'
import { checkWithSchema } from './samples/schema'
import { server, submitEntry } from './samples/server'
import { EmailField as Recap } from './samples/recap'
import { EntryForm as BrowserWrong } from './samples/mistake-browser-wrong'
import { EntryForm as BrowserRight } from './samples/mistake-browser-right'
import { EmailField as RedWrong } from './samples/mistake-red-wrong'
import { EmailField as RedRight } from './samples/mistake-red-right'
import * as rulesWrong from './samples/mistake-rules-wrong'
import * as rulesRight from './samples/mistake-rules-right'
import { PhoneField } from './samples/question-link'

beforeEach(() => {
  server.wait = 20
  server.received.length = 0
})

const adult: Entry = { bibName: 'Kofi', email: 'kofi@example.com', birthDate: '1990-06-01', distance: 'marathon', phone: '07700 900123' }
const field = (label: string) => screen.getByLabelText(label) as HTMLInputElement
const send = () => screen.getByRole('button', { name: 'Send my entry' })
const pause = (ms: number) => act(() => new Promise((resolve) => setTimeout(resolve, ms)))

/** Types into the fields that have a label, and sets the date and the distance. */
async function fill(user: ReturnType<typeof userEvent.setup>, entry: Partial<Entry>) {
  const labels: Record<string, string> = { bibName: 'Name on your bib', email: 'Email', phone: 'Emergency phone' }
  for (const [name, value] of Object.entries(entry)) {
    if (name === 'birthDate') fireEvent.change(field('Date of birth'), { target: { value } })
    else if (name === 'distance') await user.selectOptions(field('Distance'), value)
    else {
      await user.clear(field(labels[name]!))
      await user.type(field(labels[name]!), value)
    }
  }
}

describe('the problem', () => {
  test('checking at every key shows a message before anything is typed, and at the first letter', async () => {
    const user = userEvent.setup()
    render(<Typing />)
    expect(screen.getByText('Enter your email address.')).toBeInTheDocument()
    await user.type(field('Email'), 'a')
    expect(screen.getByText('Enter an email address such as name@example.com.')).toBeInTheDocument()
  })

  test('checking only on Send keeps a message after the field is right, and a taken bib name is “Something went wrong.”', async () => {
    const user = userEvent.setup()
    render(<OnSend />)
    expect(screen.queryByText(/Enter/)).toBe(null)
    await user.click(send())
    expect(screen.getByText('Enter your email address.')).toBeInTheDocument()
    await fill(user, { ...adult, bibName: 'Ada' })
    expect(screen.getByText('Enter your email address.')).toBeInTheDocument()
    await user.click(send())
    await pause(50)
    expect(screen.getByText('Something went wrong.')).toBeInTheDocument()
  })
})

describe('when to check', () => {
  test('no message while typing for the first time; a message when the field is left; gone as soon as it is right', async () => {
    const user = userEvent.setup()
    render(<EmailField />)
    await user.type(field('Email'), 'ada')
    expect(screen.queryByText(/Enter/)).toBe(null)
    await user.tab()
    expect(screen.getByText('Enter an email address such as name@example.com.')).toBeInTheDocument()
    await user.click(field('Email'))
    await user.type(field('Email'), '@example.com')
    expect(field('Email')).toHaveFocus()
    expect(screen.queryByText(/Enter/)).toBe(null)
  })
})

describe('the entry form', () => {
  test('says nothing until a field is left', async () => {
    const user = userEvent.setup()
    render(<EntryForm />)
    await user.click(field('Name on your bib'))
    expect(screen.queryByText(/Enter/)).toBe(null)
    await user.tab()
    expect(field('Name on your bib')).toHaveAccessibleDescription('Enter the name for your bib.')
    expect(field('Name on your bib')).toHaveAttribute('aria-invalid', 'true')
    expect(field('Email')).toHaveAttribute('aria-invalid', 'false')
  })

  test('Send shows every message, linked to its field, sends nothing, and puts the focus on the first field to fix', async () => {
    const user = userEvent.setup()
    render(<EntryForm />)
    await fill(user, { email: 'kofi@example.com' })
    await user.click(send())
    expect(field('Name on your bib')).toHaveAccessibleDescription('Enter the name for your bib.')
    expect(field('Date of birth')).toHaveAccessibleDescription('Enter your date of birth.')
    expect(field('Emergency phone')).toHaveAccessibleDescription('Enter a phone number for emergencies.')
    expect(field('Email')).not.toHaveAttribute('aria-describedby')
    expect(field('Name on your bib')).toHaveFocus()
    expect(server.received).toEqual([])
  })

  test('a runner under 18 on race day cannot enter the marathon, and the message goes with the 10 km', async () => {
    const user = userEvent.setup()
    render(<EntryForm />)
    await fill(user, { ...adult, birthDate: '2010-01-01' })
    await user.click(send())
    expect(field('Distance')).toHaveAccessibleDescription('Runners under 18 on race day can enter the 10 km, not the marathon.')
    expect(field('Distance')).toHaveFocus()
    await user.selectOptions(field('Distance'), '10k')
    expect(field('Distance')).not.toHaveAttribute('aria-describedby')
  })

  test('a bib name taken on the server is shown at its field, with everything typed still there', async () => {
    const user = userEvent.setup()
    render(<EntryForm />)
    await fill(user, { ...adult, bibName: 'Ada' })
    const button = send()
    await user.click(button)
    expect(button).toHaveTextContent('Sending…')
    await pause(50)
    expect(field('Name on your bib')).toHaveAccessibleDescription('Another runner has this name on their bib. Choose another.')
    expect(field('Name on your bib')).toHaveFocus()
    expect(field('Email')).toHaveValue('kofi@example.com')
    expect(field('Emergency phone')).toHaveValue('07700 900123')
    await user.type(field('Name on your bib'), 'h')
    expect(field('Name on your bib')).not.toHaveAttribute('aria-describedby')
    await user.click(send())
    await pause(50)
    expect(screen.getByRole('status')).toHaveTextContent('Your entry is in. See you on the start line!')
  })
})

describe('the rules', () => {
  const entries: Entry[] = [
    emptyEntry, adult,
    { ...adult, birthDate: '2010-01-01' }, { ...adult, birthDate: '2010-01-01', distance: '10k' },
    { ...adult, birthDate: '2009-04-25' }, { ...adult, birthDate: '2009-04-26' },
    { ...adult, bibName: 'Kofi the Fast One' }, { ...adult, email: 'kofi@' }, { ...adult, phone: '123' },
  ]

  test('the age is counted on race day, to the day', () => {
    expect(checkEntry({ ...adult, birthDate: '2009-04-25' }).distance).toBeUndefined()
    expect(checkEntry({ ...adult, birthDate: '2009-04-26' }).distance).toBe('Runners under 18 on race day can enter the 10 km, not the marathon.')
  })

  test('the Zod schema gives the same messages as the rules', () => {
    for (const entry of entries) expect(checkWithSchema(entry), JSON.stringify(entry)).toEqual(checkEntry(entry))
  })

  test('the server runs the same rules, because a request can come from anywhere', async () => {
    expect(await submitEntry({ ...adult, birthDate: '2010-01-01' })).toEqual({ ok: false, errors: { distance: 'Runners under 18 on race day can enter the 10 km, not the marathon.' } })
    expect(await submitEntry(adult)).toEqual({ ok: true })
  })
})

test('the recap: no message until left, then linked to the field', async () => {
  const user = userEvent.setup()
  render(<Recap />)
  await user.type(field('Email'), 'ada')
  expect(field('Email')).not.toHaveAccessibleDescription(/./)
  await user.tab()
  expect(field('Email')).toHaveAccessibleDescription('Enter an email address such as name@example.com.')
  expect(field('Email')).toHaveAttribute('aria-invalid', 'true')
})

describe('mistakes', () => {
  test('the browser’s checks still on: Send never reaches the form’s own messages', async () => {
    const user = userEvent.setup()
    const invalid = vi.fn()
    const wrong = render(<BrowserWrong />)
    wrong.container.addEventListener('invalid', invalid, true)
    await user.click(send())
    expect(invalid).toHaveBeenCalled()
    expect(screen.queryByText('Enter the name for your bib.')).toBe(null)
    wrong.unmount()

    render(<BrowserRight />)
    await user.click(send())
    expect(screen.getByText('Enter the name for your bib.')).toBeInTheDocument()
    expect(screen.getByText('Enter your email address.')).toBeInTheDocument()
  })

  test('only red: the field has no message to read and is not marked invalid', async () => {
    const user = userEvent.setup()
    const wrong = render(<RedWrong />)
    await user.type(field('Email'), 'ada')
    await user.tab()
    expect(field('Email')).not.toHaveAccessibleDescription(/./)
    expect(field('Email')).not.toHaveAttribute('aria-invalid')
    wrong.unmount()

    render(<RedRight />)
    await user.type(field('Email'), 'ada')
    await user.tab()
    expect(field('Email')).toHaveAccessibleDescription('Enter an email address such as name@example.com.')
    expect(field('Email')).toHaveAttribute('aria-invalid', 'true')
  })

  test('rules written twice disagree: the page accepts “Annabel Lee”, the server refuses it', () => {
    const entry = { ...adult, bibName: 'Annabel Lee' }
    expect(rulesWrong.checkOnPage(entry)).toEqual({})
    expect(rulesWrong.checkOnServer(entry)).toEqual({ bibName: 'Invalid entry.' })
    expect(rulesRight.checkOnPage(entry)).toEqual({})
    expect(rulesRight.checkOnServer(entry)).toEqual({})
  })
})

test('the question: an error whose id is not the one the field points to is never read', () => {
  render(<PhoneField error="Enter a phone number of at least 7 digits." />)
  expect(screen.getByText('Enter a phone number of at least 7 digits.')).toBeInTheDocument()
  expect(field('Emergency phone')).not.toHaveAccessibleDescription(/./)
})
