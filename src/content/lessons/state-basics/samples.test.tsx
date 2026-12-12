import { act, fireEvent, render, screen } from '@testing-library/react'
import { expect, describe, test, vi } from 'vitest'
import { Booking } from './samples/booking'
import { App as Starter } from './samples/challenge/starter/app'
import { Tickets as Counter } from './samples/counter'
import { Guests } from './samples/guests'
import { Sizes as ConstantRight } from './samples/mistake-constant-right'
import { Sizes as ConstantWrong } from './samples/mistake-constant-wrong'
import { Reserve as LateRight } from './samples/mistake-late-right'
import { Reserve as LateWrong } from './samples/mistake-late-wrong'
import { Tickets as NamesRight } from './samples/mistake-names-right'
import { Tickets as NamesWrong } from './samples/mistake-names-wrong'
import { Tickets as ReadRight } from './samples/mistake-read-right'
import { Tickets as ReadWrong } from './samples/mistake-read-wrong'
import { Summary as RestRight } from './samples/mistake-rest-right'
import { Summary as RestWrong } from './samples/mistake-rest-wrong'
import { SeatMap as StartRight } from './samples/mistake-start-right'
import { SeatMap as StartWrong } from './samples/mistake-start-wrong'
import { Tickets as Outside } from './samples/outside'
import { Snacks } from './samples/push'
import { Films } from './samples/question-sort'
import { Score } from './samples/question-three'
import { Tickets as Recap } from './samples/recap'
import { SeatPicker } from './samples/seat'
import { Tickets } from './samples/tickets'
import { Prices } from './samples/two-counters'
import { Tickets as Variable } from './samples/variable'

const button = (name?: string | RegExp) => screen.getByRole('button', name ? { name } : undefined)
const click = (name?: string | RegExp) => fireEvent.click(button(name))

describe('the problem', () => {
  test('1: the variable changes and the page does not', () => {
    const log = vi.spyOn(console, 'log').mockImplementation(() => {})
    render(<Variable />)
    click()
    click()
    expect(log.mock.calls).toEqual([[2], [3]])
    expect(button()).toHaveTextContent('Tickets: 1')
    log.mockRestore()
  })
  test('2: outside, it survives, is not shown, and is shared', () => {
    const { rerender } = render(<Outside />)
    click()
    expect(button()).toHaveTextContent('Tickets: 1')
    rerender(<><Outside key="a" /><Outside key="b" /></>)
    expect(screen.getAllByRole('button').map((b) => b.textContent)).toEqual(['Tickets: 2', 'Tickets: 2'])
  })
  test('3: the same list is not a change, until something else draws the page', () => {
    const { rerender } = render(<Snacks />)
    click()
    expect(button()).toHaveTextContent(/^Snacks: Popcorn$/)
    rerender(<Snacks />)
    expect(button()).toHaveTextContent('Snacks: Popcorn, Water')
  })
})

describe('implementations', () => {
  test('a counter counts', () => {
    render(<Counter />)
    click()
    click()
    expect(button()).toHaveTextContent('Tickets: 3')
  })
  test('by value adds one, and by function adds two', () => {
    render(<Tickets />)
    click('Two more, by value')
    expect(screen.getByText('Tickets: 2')).toBeVisible()
    click('Two more, by function')
    expect(screen.getByText('Tickets: 4')).toBeVisible()
  })
  test('the booking keeps what is not changed', () => {
    render(<Booking />)
    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'Ada' } })
    click('One more ticket')
    expect(screen.getByText('Ada: 2 for Metropolis')).toBeVisible()
  })
  test('a seat can be chosen', () => {
    render(<SeatPicker />)
    expect(screen.getByText('Choose a seat')).toBeVisible()
    click('A2')
    expect(screen.getByText('Your seat: A2')).toBeVisible()
  })
  test('guests can be added, changed and removed', () => {
    render(<Guests />)
    click('Add Grace')
    fireEvent.click(screen.getByRole('checkbox', { name: 'Ada is a child' }))
    expect(screen.getAllByRole('checkbox').map((box) => (box as HTMLInputElement).checked)).toEqual([true, false, false])
    click('Remove Alan')
    expect(screen.getAllByRole('checkbox')).toHaveLength(2)
    expect(screen.getByRole('checkbox', { name: 'Grace is a child' })).toBeVisible()
  })
  test('two counters have two counts', () => {
    render(<Prices />)
    fireEvent.click(screen.getAllByRole('button')[0]!)
    expect(screen.getAllByRole('button').map((b) => b.textContent)).toEqual(['Tickets: 2', 'Tickets: 1'])
  })
  test('the recap works', () => {
    render(<Recap />)
    click(/Tickets/)
    click(/Snacks/)
    expect(button(/Tickets/)).toHaveTextContent('Tickets: 2')
    expect(button(/Snacks/)).toHaveTextContent('Snacks: Popcorn, Water')
  })
  test('the challenge starts with a basket that does nothing', () => {
    render(<Starter />)
    click('One more Popcorn')
    expect(screen.getByText('Popcorn: 1')).toBeVisible()
  })
})

describe('mistakes', () => {
  test.each([['the old value is saved', ReadWrong, 1], ['the new value is saved', ReadRight, 2]])('%s', (_, Save, saved) => {
    const save = vi.fn()
    render(<Save save={save} />)
    click()
    expect(button()).toHaveTextContent('Tickets: 2')
    expect(save.mock.calls).toEqual([[saved]])
  })
  test.each([['a new object loses the tickets', RestWrong, 'Nosferatu, tickets: none'], ['a copy keeps them', RestRight, 'Nosferatu, tickets: 2']])('%s', (_, Summary, text) => {
    render(<Summary />)
    click()
    expect(screen.getByText(text)).toBeVisible()
  })
  test.each([['two late answers count once', LateWrong, 1], ['with a function, both count', LateRight, 2]])('%s', async (_, Reserve, count) => {
    let answer = () => {}
    const server = new Promise<void>((resolve) => { answer = resolve })
    render(<Reserve ask={() => server} />)
    click()
    click()
    await act(async () => { answer() })
    expect(button()).toHaveTextContent(`Reserved: ${count}`)
  })
  test.each([['a call runs every time', StartWrong, 2], ['a function runs once', StartRight, 1]])('%s', (_, SeatMap, times) => {
    const read = vi.fn(() => ['A1', 'A2'])
    render(<SeatMap readSeats={read} />)
    click()
    expect(button()).toHaveTextContent('2 seats, large')
    expect(read).toHaveBeenCalledTimes(times)
  })
  test('a constant shows the same list', () => {
    render(<><ConstantWrong /><ConstantRight /></>)
    expect(screen.getAllByRole('listitem').map((li) => li.textContent)).toEqual(['Small', 'Large', 'Small', 'Large'])
  })
  test('only the better buttons have a meaning, and only its number is announced', () => {
    const { unmount } = render(<NamesWrong />)
    expect(button('+')).toBeVisible()
    expect(screen.queryByRole('status')).toBeNull()
    unmount()
    render(<NamesRight />)
    click('One more ticket')
    // An <output> has the role "status", so a screen reader says the new number.
    expect(screen.getByRole('status', { name: 'Tickets' })).toHaveTextContent('2')
  })
})

describe('questions', () => {
  test('5 and then one more is 6', () => {
    render(<Score />)
    click()
    expect(button()).toHaveTextContent('Score: 6')
  })
  test('sorting the list itself shows nothing', () => {
    render(<Films />)
    click()
    expect(button()).toHaveTextContent('Nosferatu, Metropolis')
  })
})
