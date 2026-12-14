import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, test, vi } from 'vitest'
import { GuestList as AddGuest } from './samples/add-guest'
import { App as Starter } from './samples/challenge/starter/app'
import { Guests as Editor } from './samples/editor'
import { GuestList as Guests } from './samples/guests'
import { GuestList as Guests1 } from './samples/guests-1'
import { GuestList as Guests2 } from './samples/guests-2'
import { GuestList as Guests3 } from './samples/guests-3'
import { KeyedList } from './samples/keyed-list'
import { Chat } from './samples/messages'
import { SignupForm as InsideRight } from './samples/mistake-inside-right'
import { SignupForm as InsideWrong } from './samples/mistake-inside-wrong'
import { GuestList as KeyInsideRight } from './samples/mistake-key-inside-right'
import { GuestList as KeyInsideWrong } from './samples/mistake-key-inside-wrong'
import { GuestList as NamesRight } from './samples/mistake-names-right'
import { GuestList as NamesWrong } from './samples/mistake-names-wrong'
import { Sales as RefreshRight } from './samples/mistake-refresh-right'
import { Sales as RefreshWrong } from './samples/mistake-refresh-wrong'
import { GuestTable as WrapperRight } from './samples/mistake-wrapper-right'
import { GuestTable as WrapperWrong } from './samples/mistake-wrapper-wrong'
import { SearchPage } from './samples/question-inside'
import { Panel } from './samples/question-place'
import { GuestList as Recap } from './samples/recap'

const click = (name: string) => fireEvent.click(screen.getByRole('button', { name }))
const note = (name: string) => (screen.getByRole('textbox', { name: `Note for ${name}` }) as HTMLInputElement).value
const write = (name: string, value: string) => fireEvent.change(screen.getByRole('textbox', { name: `Note for ${name}` }), { target: { value } })
const quiet = () => vi.spyOn(console, 'error').mockImplementation(() => {})

describe('the problem', () => {
  test('1: a list that never changes is fine', () => {
    render(<Guests1 />)
    write('Bea', 'vegan')
    expect(note('Bea')).toBe('vegan')
  })
  test('2: removing Ada gives her note to Bea', () => {
    render(<Guests2 />)
    write('Ada', 'late')
    click('Remove Ada')
    expect(note('Bea')).toBe('late')
  })
  test('3: new keys at every render empty every note', () => {
    render(<Guests3 />)
    write('Bea', 'vegan')
    expect(note('Bea')).toBe('vegan')
    click('Remove Ada')
    expect(note('Bea')).toBe('')
  })
})

describe('implementations', () => {
  test('with ids, notes stay with their guests, also when the order changes', () => {
    render(<Guests />)
    write('Ada', 'late')
    write('Cai', 'brings a cake')
    click('Reverse the order')
    expect([note('Cai'), note('Ada')]).toEqual(['brings a cake', 'late'])
    click('Remove Bea')
    expect([note('Cai'), note('Ada')]).toEqual(['brings a cake', 'late'])
  })
  test('a new guest gets its id when it is made, once', () => {
    let n = 0
    const makeId = vi.fn(() => `id-${++n}`)
    render(<AddGuest makeId={makeId} />)
    for (const name of ['Ada', 'Bea']) {
      fireEvent.change(screen.getByRole('textbox', { name: 'Name' }), { target: { value: name } })
      click('Add')
    }
    expect(screen.getAllByRole('listitem').map((li) => li.textContent)).toEqual(['Bea', 'Ada'])
    expect(makeId).toHaveBeenCalledTimes(2)
  })
  test('the default id comes from the browser', () => expect(typeof crypto.randomUUID()).toBe('string'))
  test('the invitation starts again for another guest, and not before', () => {
    render(<Editor />)
    const box = () => screen.getByRole('textbox', { name: 'Invitation' }) as HTMLTextAreaElement
    fireEvent.change(box(), { target: { value: 'Dear Ada, see you at 8.' } })
    click('Ada')
    expect(box().value).toBe('Dear Ada, see you at 8.')
    click('Bea')
    expect(box().value).toBe('Dear Bea, you are invited.')
  })
  test('a keyed list renders each item', () => {
    render(<KeyedList items={[{ id: 'x', title: 'One' }, { id: 'y', title: 'Two' }]} render={(item) => item.title} />)
    expect(screen.getAllByRole('listitem').map((li) => li.textContent)).toEqual(['One', 'Two'])
  })
  test('older messages above keep the open ones open', () => {
    render(<Chat recent={[{ id: 3, text: 'See you' }]} older={[{ id: 1, text: 'Hi' }, { id: 2, text: 'Lunch?' }]} />)
    click('See you')
    click('Load older messages')
    expect(screen.getByRole('button', { name: 'See you' })).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('button', { name: 'Hi' })).toHaveAttribute('aria-expanded', 'false')
  })
  test('the recap keeps the note of the second guest', () => {
    render(<Recap />)
    fireEvent.change(screen.getByRole('textbox', { name: 'Bea' }), { target: { value: 'vegan' } })
    click('Remove the first')
    expect(screen.getByRole('textbox', { name: 'Bea' })).toHaveValue('vegan')
  })
  test('the challenge gives a note to the wrong book', () => {
    render(<Starter />)
    write('Dune', 'Sand')
    click('Remove Dune')
    expect(note('Emma')).toBe('Sand')
  })
})

describe('mistakes', () => {
  test.each([['a component made while rendering forgets', InsideWrong, 'Show the password'], ['one made outside remembers', InsideRight, 'Hide the password']])('%s', (_, Form, label) => {
    render(<Form />)
    click('Show the password')
    fireEvent.change(screen.getByRole('textbox', { name: 'Email' }), { target: { value: 'a@b.c' } })
    expect(screen.getByRole('button', { name: label })).toBeVisible()
  })
  test('two guests with one name make React warn', () => {
    const error = quiet()
    const guests = [{ id: '1', name: 'Sam' }, { id: '2', name: 'Sam' }]
    const { unmount } = render(<NamesWrong guests={guests} />)
    expect(error.mock.calls.flat().join(' ')).toContain('same key')
    unmount()
    error.mockClear()
    render(<NamesRight guests={guests} />)
    expect(screen.getAllByRole('listitem')).toHaveLength(2)
    expect(error).not.toHaveBeenCalled()
  })
  test.each([['a key inside the row is ignored', KeyInsideWrong, 'late'], ['a key in the list works', KeyInsideRight, '']])('%s', (_, List, text) => {
    quiet()
    render(<List />)
    write('Ada', 'late')
    click('Remove the first')
    expect(note('Bea')).toBe(text)
  })
  test.each([['a key that changes loses the zoom', RefreshWrong, 'Zoom: 1×'], ['new props keep it', RefreshRight, 'Zoom: 2×']])('%s', (_, Sales, zoom) => {
    render(<Sales />)
    click('Zoom: 1×')
    click('Add today')
    expect(screen.getByText('4 days')).toBeVisible()
    expect(screen.getByRole('button', { name: zoom })).toBeVisible()
  })
  test('rows wrapped in a div are not rows of the table', () => {
    quiet()
    const { container, unmount } = render(<WrapperWrong />)
    expect([...container.querySelector('tbody')!.children].map((child) => child.tagName)).toContain('DIV')
    unmount()
    const right = render(<WrapperRight />)
    expect([...right.container.querySelector('tbody')!.children].every((child) => child.tagName === 'TR')).toBe(true)
    expect(within(right.container).getAllByRole('rowheader')).toHaveLength(3)
  })
})

describe('the questions are right', () => {
  test('a title that comes and goes leaves the counter alone', () => {
    render(<Panel />)
    click('Visitors: 0')
    click('Visitors: 1')
    click('Title on or off')
    expect(screen.queryByRole('heading')).toBeNull()
    expect(screen.getByRole('button', { name: 'Visitors: 2' })).toBeVisible()
  })
  test('a search box made while rendering loses every letter but the last', () => {
    render(<SearchPage />)
    fireEvent.change(screen.getByRole('textbox', { name: 'Search' }), { target: { value: 'a' } })
    expect(screen.getByRole('textbox', { name: 'Search' })).toHaveValue('')
  })
})
