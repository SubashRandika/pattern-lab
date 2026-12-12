import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, test, vi } from 'vitest'
import { Comment } from './samples/action'
import { AddressForm } from './samples/address'
import { BookingForm } from './samples/booking-form'
import { App as Starter } from './samples/challenge/starter/app'
import { Search as LabelRight } from './samples/mistake-label-right'
import { Search as LabelWrong } from './samples/mistake-label-wrong'
import { Contact as NameRight } from './samples/mistake-name-right'
import { Contact as NameWrong } from './samples/mistake-name-wrong'
import { Seats as NumberRight } from './samples/mistake-number-right'
import { Seats as NumberWrong } from './samples/mistake-number-wrong'
import { Email as OwnRight } from './samples/mistake-own-right'
import { Email as OwnWrong } from './samples/mistake-own-wrong'
import { Review as ResetRight } from './samples/mistake-reset-right'
import { Review as ResetWrong } from './samples/mistake-reset-wrong'
import { Pay as TwiceRight } from './samples/mistake-twice-right'
import { Pay as TwiceWrong } from './samples/mistake-twice-wrong'
import { Newsletter } from './samples/newsletter'
import { Order } from './samples/question-data'
import { Signup as Recap } from './samples/recap'
import { Signup } from './samples/signup'
import { Signup as Signup1 } from './samples/signup-1'
import { Signup as Signup2 } from './samples/signup-2'
import { Signup as Signup3 } from './samples/signup-3'

afterEach(() => { vi.useRealTimers() })

const field = (name: string) => screen.getByRole<HTMLInputElement>('textbox', { name })
const boxes = () => screen.getAllByRole<HTMLInputElement>('textbox')
const click = () => userEvent.click(screen.getByRole('button'))

/** A server that answers when the test says so. */
function server<T = void>() {
  const answers: { resolve: (value: T) => void; reject: (error: Error) => void }[] = []
  const save = vi.fn<(...sent: unknown[]) => Promise<T>>(() => new Promise<T>((resolve, reject) => { answers.push({ resolve, reject }) }))
  return { save, accept: (value: T) => act(async () => { answers.at(-1)!.resolve(value) }), refuse: () => act(async () => { answers.at(-1)!.reject(new Error('offline')) }) }
}

describe('the problem', () => {
  test('1: without a form, Enter does nothing, and no field has a label', async () => {
    const { save } = server()
    render(<Signup1 save={save} />)
    await userEvent.type(screen.getByPlaceholderText('Name'), 'Ada{Enter}')
    expect(save).not.toHaveBeenCalled()
    expect(screen.queryByLabelText('Name')).toBeNull()
    await click()
    expect(save).toHaveBeenCalledOnce()
  })
  test('2: with a form, Enter works, and every click sends it again', async () => {
    const { save } = server()
    render(<Signup2 save={save} />)
    await userEvent.type(screen.getByPlaceholderText('Name'), 'Ada{Enter}')
    await click()
    await click()
    expect(save.mock.calls).toEqual([['Ada', ''], ['Ada', ''], ['Ada', '']])
  })
  test('3: emptied too early, everything is lost when it fails', async () => {
    const { save, refuse } = server()
    render(<Signup3 save={save} />)
    await userEvent.type(screen.getByPlaceholderText('Name'), 'Ada')
    await click()
    await refuse()
    expect(screen.getByText('Something went wrong.')).toBeVisible()
    expect(boxes().map((box) => box.value)).toEqual(['', ''])
  })
})

describe('implementations', () => {
  test('the newsletter reads its field, and the browser refuses what is no address', async () => {
    const subscribe = vi.fn()
    render(<Newsletter subscribe={subscribe} />)
    await userEvent.type(field('Email'), 'ada{Enter}')
    expect(field('Email')).toBeInvalid()
    expect(subscribe).not.toHaveBeenCalled()
    await userEvent.type(field('Email'), '@example.com{Enter}')
    expect(subscribe).toHaveBeenCalledWith('ada@example.com')
  })
  test('one function changes every field of the address', async () => {
    const save = vi.fn()
    render(<AddressForm save={save} />)
    await userEvent.type(field('Street'), 'Main 1')
    await userEvent.type(field('City'), 'Galle')
    await userEvent.selectOptions(screen.getByRole('combobox', { name: 'Country' }), 'India')
    expect(screen.getByText('Goes to: Main 1, Galle, India')).toBeVisible()
    await click()
    expect(save).toHaveBeenCalledWith({ street: 'Main 1', city: 'Galle', country: 'India' })
  })
  test('the sign-up keeps the name after a failure, and welcomes after a success', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true })
    const second = () => act(async () => { await vi.advanceTimersByTimeAsync(1000) })
    render(<Signup />)
    await userEvent.type(field('Name'), 'Max{Enter}')
    expect(screen.getByRole('button', { name: 'Sending…' })).toBeVisible()
    await second()
    expect(screen.getByRole('alert')).toHaveTextContent('This name is taken.')
    expect(field('Name')).toHaveValue('Max')
    await userEvent.type(field('Name'), 'ine{Enter}')
    expect(screen.queryByRole('alert')).toBeNull()
    await second()
    expect(screen.getByRole('status')).toHaveTextContent('Welcome, Maxine!')
  })
  test('the booking gets a number, a yes or no, and one of two words', async () => {
    const book = vi.fn()
    render(<BookingForm book={book} />)
    await userEvent.type(field('Name'), ' Ada ')
    await click()
    expect(book).toHaveBeenLastCalledWith({ name: 'Ada', guests: 2, window: false, meal: 'dinner' })
    await userEvent.click(screen.getByRole('checkbox', { name: 'By the window' }))
    await userEvent.click(screen.getByRole('radio', { name: 'Lunch' }))
    await click()
    expect(book).toHaveBeenLastCalledWith({ name: 'Ada', guests: 2, window: true, meal: 'lunch' })
    expect(screen.getByRole('group', { name: 'Meal' })).toBeVisible()
  })
  test('the comment keeps its text after a failure, and is empty after a success', async () => {
    const { save, accept, refuse } = server()
    render(<Comment post={save} />)
    await userEvent.type(field('Comment'), 'Nice{Enter}')
    await refuse()
    expect(screen.getByRole('alert')).toBeVisible()
    expect(field('Comment')).toHaveValue('Nice')
    await click()
    await accept()
    expect(save.mock.calls).toEqual([['Nice'], ['Nice']])
    expect(screen.queryByRole('alert')).toBeNull()
    expect(field('Comment')).toHaveValue('')
  })
  test('the recap sends once, and says how it ended', async () => {
    const { save, accept, refuse } = server()
    render(<Recap save={save} />)
    await userEvent.type(field('Email'), 'ada@example.com{Enter}')
    await click()
    expect(save).toHaveBeenCalledOnce()
    await refuse()
    expect(screen.getByRole('alert')).toBeVisible()
    expect(field('Email')).toHaveValue('ada@example.com')
    await click()
    await accept()
    expect(screen.getByRole('status')).toHaveTextContent('Welcome!')
  })
  test('the challenge starts with a form that sends texts and forgets them', async () => {
    const log = vi.spyOn(console, 'log').mockImplementation(() => {})
    render(<Starter />)
    await userEvent.type(boxes()[0]!, 'Ada')
    await click()
    expect(log).toHaveBeenCalledWith('Sending', { name: 'Ada', guests: '2' })
    expect(boxes()[0]).toHaveValue('')
    log.mockRestore()
  })
})

describe('mistakes', () => {
  test.each([['two clicks pay twice', TwiceWrong, 2], ['the second one is ignored', TwiceRight, 1]])('%s', async (_, Pay, times) => {
    const { save, accept } = server()
    render(<Pay pay={save} />)
    await click()
    await click()
    expect(save).toHaveBeenCalledTimes(times)
    await accept()
    expect(screen.getByRole('button', { name: 'Pay 20 euros' })).toBeVisible()
  })
  test('only a label stays, and can be clicked', async () => {
    const { container, unmount } = render(<LabelWrong />)
    expect(container.querySelector('label')).toBeNull()
    unmount()
    render(<LabelRight />)
    await userEvent.click(screen.getByText('City'))
    expect(field('City')).toHaveFocus()
  })
  test.each([['as a number, an empty field becomes 0', NumberWrong, '0'], ['as a text, it can be empty', NumberRight, '']])('%s', async (_, Seats, empty) => {
    const book = vi.fn()
    render(<Seats book={book} />)
    await userEvent.type(field('Seats'), '{Backspace}')
    expect(field('Seats')).toHaveValue(empty)
    await userEvent.type(field('Seats'), '5{Enter}')
    expect(book).toHaveBeenCalledWith(5)
  })
  test.each([['without a name, the phone is missing', NameWrong, { name: 'Ada' }], ['with a name, it is there', NameRight, { name: 'Ada', phone: '077' }]])('%s', async (_, Contact, expected) => {
    const send = vi.fn()
    render(<Contact send={send} />)
    await userEvent.type(field('Name'), 'Ada')
    await userEvent.type(field('Phone'), '077')
    await click()
    expect(send).toHaveBeenCalledWith(expected)
  })
  test.each([['React empties the form although it has failed', ResetWrong, ''], ['text in state stays', ResetRight, 'Lovely']])('%s', async (_, Review, kept) => {
    const { save, accept } = server<boolean>()
    render(<Review post={save} />)
    await userEvent.type(field('Review'), 'Lovely')
    await click()
    await accept(false)
    expect(screen.getByRole('alert')).toBeVisible()
    expect(field('Review')).toHaveValue(kept)
  })
  test.each([['a check of your own accepts “@”', OwnWrong, true], ['the browser does not', OwnRight, false]])('%s', async (_, Email, sent) => {
    const send = vi.fn()
    render(<Email send={send} />)
    await userEvent.type(field('Email'), '@{Enter}')
    expect(send.mock.calls.length > 0).toBe(sent)
    send.mockClear()
    await userEvent.clear(field('Email'))
    await userEvent.type(field('Email'), 'ada@example.com{Enter}')
    expect(send).toHaveBeenCalledWith('ada@example.com')
  })
})

test('the question is right: a form gives texts, and leaves out what is not ticked', async () => {
  const log = vi.fn()
  render(<Order log={log} />)
  await click()
  expect(log.mock.calls.flat()).toEqual(['3', null])
})
