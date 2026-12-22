import { act, render, renderHook, screen } from '@testing-library/react'
import userEvent, { type UserEvent } from '@testing-library/user-event'
import { beforeEach, describe, expect, test, vi } from 'vitest'
import { AdoptionForm as HiddenSteps } from './samples/adoption-1'
import { AdoptionForm as NumberedSteps } from './samples/adoption-2'
import { AdoptionForm } from './samples/adoption-form'
import { AdoptionPage } from './samples/app'
import { homeQuestions, Questions, whatApplies as fromData } from './samples/form-from-data'
import { TwoSteps as FocusWrong } from './samples/mistake-focus-wrong'
import { TwoSteps as FocusRight } from './samples/mistake-focus-right'
import { sendApplication as sendWrong } from './samples/mistake-sent-wrong'
import { sendApplication as sendRight } from './samples/mistake-sent-right'
import { useSteps } from './samples/question-bug'
import { Steps } from './samples/question-hidden'
import { Adoption as Recap } from './samples/recap'
import { empty, inbox, stepsFor, whatApplies, type Answers } from './samples/rescue'
import { useState } from 'react'

beforeEach(() => {
  inbox.wait = 10
  inbox.received = []
})

const heading = () => screen.queryByRole('heading')?.textContent ?? 'nothing'
const field = (name: string) => screen.getByLabelText(name) as HTMLInputElement
const press = (user: UserEvent, name: string) => user.click(screen.getByRole('button', { name }))

async function you(user: UserEvent) {
  await user.type(field('Your name'), 'Ana')
  await user.type(field('Email'), 'ana@example.com')
  await press(user, 'Next')
}
async function houseWithGarden(user: UserEvent, fence = '120') {
  await user.click(field('A house'))
  await user.click(field('It has a garden'))
  if (fence) await user.type(field('Height of the fence in cm'), fence)
}

describe('the problem', () => {
  test('steps kept with hidden: an empty field in a hidden step stops Send, and nothing says so', async () => {
    const user = userEvent.setup()
    const send = vi.fn()
    render(<HiddenSteps send={send} />)
    await user.type(field('Your name'), 'Ana')
    await user.type(field('Email'), 'ana@example.com')
    await user.click(screen.getByRole('button', { name: 'Next' }))
    await user.click(field('A house'))
    await user.click(field('It has a garden'))
    await user.click(screen.getByRole('button', { name: 'Next' }))
    await press(user, 'Send')
    expect(send).not.toHaveBeenCalled()
    expect(screen.queryByRole('alert')).toBeNull()
  })

  test('the step as a number: Change, untick other pets, and Next shows nothing; the fence of a flat is sent', async () => {
    const user = userEvent.setup()
    const send = vi.fn()
    render(<NumberedSteps send={send} />)
    await you(user)
    await houseWithGarden(user)
    await user.click(field('I have other pets'))
    await press(user, 'Next')
    await press(user, 'Add a pet')
    await user.type(field('Name of pet 1'), 'Tiddles')
    await press(user, 'Next')
    expect(heading()).toBe('Check and send')
    await press(user, 'Change your home')
    await user.click(field('I have other pets'))
    await user.click(field('A flat'))
    await press(user, 'Next')
    expect(heading()).toBe('nothing')
    expect(document.body.querySelector('form')).toBeNull()
    expect(send).not.toHaveBeenCalled()
  })

  test('the step as a number sends every answer, also the fence of a flat', async () => {
    const user = userEvent.setup()
    const send = vi.fn()
    render(<NumberedSteps send={send} />)
    await you(user)
    await houseWithGarden(user)
    await user.click(field('A flat'))
    await press(user, 'Next')
    await press(user, 'Send')
    expect(send.mock.calls[0]![0]).toMatchObject({ home: 'flat', garden: true, fence: '120' })
  })
})

describe('the rules', () => {
  test('the steps follow from the answers, and only what applies is sent', () => {
    expect(stepsFor(empty)).toEqual(['you', 'home', 'check'])
    expect(stepsFor({ ...empty, otherPets: true })).toEqual(['you', 'home', 'pets', 'check'])
    const flat: Answers = { ...empty, name: 'Ana', email: 'a@b.c', home: 'flat', garden: true, fence: '120', pets: [{ id: 1, kind: 'Cat', name: 'Tiddles' }] }
    expect(whatApplies(flat)).toEqual({ name: 'Ana', email: 'a@b.c', home: 'flat', otherPets: false })
    expect(whatApplies({ ...flat, home: 'house', otherPets: true })).toEqual({ name: 'Ana', email: 'a@b.c', home: 'house', garden: true, fence: 120, otherPets: true, pets: [{ kind: 'Cat', name: 'Tiddles' }] })
  })

  test('questions from data: shown and sent by the same rule', async () => {
    const user = userEvent.setup()
    function Page() {
      const [values, setValues] = useState<Record<string, string | boolean>>({})
      return <><Questions questions={homeQuestions} values={values} set={(id, value) => setValues({ ...values, [id]: value })} /><output>{JSON.stringify(fromData(homeQuestions, values))}</output></>
    }
    render(<Page />)
    expect(screen.queryByLabelText('It has a garden')).toBeNull()
    await user.click(field('You live in a house'))
    await user.click(field('It has a garden'))
    await user.type(field('Height of the fence in cm'), '90')
    await user.click(field('You live in a house'))
    expect(screen.queryByLabelText('Height of the fence in cm')).toBeNull()
    expect(JSON.parse(screen.getByRole('status').textContent!)).toEqual({ house: false, alone: '' })
  })
})

describe('the form', () => {
  test('Next checks only this step; Enter means Next; Back keeps the answers', async () => {
    const user = userEvent.setup()
    render(<AdoptionForm send={inbox.send} />)
    await press(user, 'Next')
    expect(heading()).toBe('About you')
    await user.type(field('Your name'), 'Ana')
    await user.type(field('Email'), 'ana@example.com{Enter}')
    expect(heading()).toBe('Your home')
    await press(user, 'Back')
    expect(field('Your name').value).toBe('Ana')
  })

  test('the fence is asked only with a garden', async () => {
    const user = userEvent.setup()
    render(<AdoptionForm send={inbox.send} />)
    await you(user)
    expect(screen.queryByLabelText('It has a garden')).toBeNull()
    await houseWithGarden(user, '')
    expect(field('Height of the fence in cm')).toBeRequired()
    await user.click(field('It has a garden'))
    expect(screen.queryByLabelText('Height of the fence in cm')).toBeNull()
  })

  test('a group that repeats: the right pet is removed', async () => {
    const user = userEvent.setup()
    render(<AdoptionForm send={inbox.send} />)
    await you(user)
    await user.click(field('A flat'))
    await user.click(field('I have other pets'))
    await press(user, 'Next')
    expect(heading()).toBe('Your other pets')
    await press(user, 'Add a pet')
    await press(user, 'Add a pet')
    await user.type(field('Name of pet 1'), 'Rex')
    await user.type(field('Name of pet 2'), 'Tiddles')
    await press(user, 'Remove pet 1')
    expect(field('Name of pet 1').value).toBe('Tiddles')
    expect(screen.queryByLabelText('Name of pet 2')).toBeNull()
  })

  test('the focus goes to the heading of each new step, and not when the page opens', async () => {
    const user = userEvent.setup()
    render(<AdoptionForm send={inbox.send} />)
    expect(document.activeElement).toBe(document.body)
    await you(user)
    expect(document.activeElement).toBe(screen.getByRole('heading', { name: 'Your home' }))
    await press(user, 'Back')
    expect(document.activeElement).toBe(screen.getByRole('heading', { name: 'About you' }))
  })

  test('Change from the check: back to the check, also when a step has gone, and through a step that is new', async () => {
    const user = userEvent.setup()
    render(<AdoptionForm send={inbox.send} />)
    await you(user)
    await user.click(field('A flat'))
    await user.click(field('I have other pets'))
    await press(user, 'Next')
    await press(user, 'Add a pet')
    await user.type(field('Name of pet 1'), 'Tiddles')
    await press(user, 'Next')
    await press(user, 'Change your home')
    await user.click(field('I have other pets'))
    await press(user, 'Next')
    expect(heading()).toBe('Check and send')
    await press(user, 'Change your home')
    await user.click(field('I have other pets'))
    await press(user, 'Next')
    expect(heading()).toBe('Check and send')
  })

  test('a step that is new comes first, and Send sends only what applies', async () => {
    const user = userEvent.setup()
    render(<AdoptionForm send={inbox.send} />)
    await you(user)
    await houseWithGarden(user)
    await press(user, 'Next')
    await press(user, 'Change your home')
    await user.click(field('A flat'))
    await user.click(field('I have other pets'))
    await press(user, 'Next')
    expect(heading()).toBe('Your other pets')
    await press(user, 'Add a pet')
    await user.type(field('Name of pet 1'), 'Rex')
    await press(user, 'Next')
    expect(heading()).toBe('Check and send')
    await press(user, 'Send')
    await act(() => new Promise((resolve) => setTimeout(resolve, 30)))
    expect(inbox.received).toEqual([{ name: 'Ana', email: 'ana@example.com', home: 'flat', otherPets: true, pets: [{ kind: 'Dog', name: 'Rex' }] }])
    expect(screen.getByRole('status')).toHaveTextContent('Thank you.')
  })

  test('the playground page shows what the rescue received', async () => {
    const user = userEvent.setup()
    render(<AdoptionPage />)
    await you(user)
    await user.click(field('A flat'))
    await press(user, 'Next')
    await press(user, 'Send')
    expect(await screen.findByLabelText('What the rescue received')).toHaveTextContent('"home": "flat"')
  })

  test('the recap goes through the steps and sends what applies', async () => {
    const user = userEvent.setup()
    render(<Recap />)
    await you(user)
    await houseWithGarden(user)
    await user.click(field('A flat'))
    await press(user, 'Next')
    expect(heading()).toBe('Check and send')
    await press(user, 'Send')
    await act(() => new Promise((resolve) => setTimeout(resolve, 30)))
    expect(inbox.received).toEqual([{ name: 'Ana', email: 'ana@example.com', home: 'flat', otherPets: false }])
  })
})

describe('the mistakes and questions', () => {
  test('autoFocus on a heading does nothing; a ref and an effect move the focus', async () => {
    for (const [Steps, moves] of [[FocusWrong, false], [FocusRight, true]] as const) {
      const user = userEvent.setup()
      const view = render(<Steps />)
      await press(user, 'Next')
      expect(document.activeElement === screen.getByRole('heading', { name: 'Step 2' })).toBe(moves)
      view.unmount()
    }
  })

  test('sending the answers sends the fence of a flat; sending what applies does not', async () => {
    const flat: Answers = { ...empty, name: 'Ana', email: 'a@b.c', home: 'flat', garden: true, fence: '120' }
    await sendWrong(flat)
    await sendRight(flat)
    expect(inbox.received[0]).toMatchObject({ fence: '120' })
    expect(inbox.received[1]).not.toHaveProperty('fence')
  })

  test('the question with a bug: after a step has gone, the number points past the end', () => {
    const { result, rerender } = renderHook((answers: Answers) => useSteps(answers), { initialProps: { ...empty, otherPets: true } })
    act(() => result.current.next())
    act(() => result.current.next())
    act(() => result.current.next())
    expect(result.current.title).toBe('Check and send')
    act(() => result.current.change(1))
    rerender({ ...empty, otherPets: false })
    act(() => result.current.next())
    expect(result.current.title).toBeUndefined()
  })

  test('the question: a required field in a hidden step stops the form', async () => {
    const onSend = vi.fn()
    render(<Steps step={2} onSend={onSend} />)
    await press(userEvent.setup(), 'Send')
    expect(onSend).not.toHaveBeenCalled()
  })
})
