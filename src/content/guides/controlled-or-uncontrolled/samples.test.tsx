import { fireEvent, render, screen } from '@testing-library/react'
import { useState } from 'react'
import { expect, test, vi } from 'vitest'
import { takeRuns } from '@/test/run-log'
import { BookingForm } from './samples/booking-form'
import { PitchPicker as Both } from './samples/picker-both'
import { MapPage, PitchPicker as Controlled, SurprisePage } from './samples/picker-controlled'
import { PitchPicker as Own } from './samples/picker-own'
import { BookingFields } from './samples/pitch-field'

vi.mock('react/jsx-dev-runtime', async (original) => (await import('@/test/run-log')).logRuns(original))
vi.mock('react/jsx-runtime', async (original) => (await import('@/test/run-log')).logRuns(original))

const choose = (pitch: string) => fireEvent.click(screen.getByRole('radio', { name: pitch }))
const click = (name: string) => fireEvent.click(screen.getByRole('button', { name }))
const chosen = () => screen.getAllByRole<HTMLInputElement>('radio').find((radio) => radio.checked)?.value
/** What runs when somebody chooses B1. */
function runsAtChoice() {
  takeRuns()
  choose('B1')
  expect(chosen()).toBe('B1')
  return takeRuns()
}

test('uncontrolled: the form reads the pitch when it is sent, and a choice runs no component', () => {
  const book = vi.fn()
  render(<BookingForm book={book} />)
  click('Book')
  expect(runsAtChoice()).toEqual([])
  click('Book')
  expect(book.mock.calls).toEqual([['A1'], ['B1']])
})

test('uncontrolled: another defaultValue changes nothing, and a new key starts the picker again', () => {
  const { rerender } = render(<Own key="1" defaultValue="A1" />)
  rerender(<Own key="1" defaultValue="B2" />)
  expect(chosen()).toBe('A1')
  rerender(<Own key="2" defaultValue="B2" />)
  expect(chosen()).toBe('B2')
})

test('controlled: the map follows, and the page runs', () => {
  render(<MapPage />)
  expect(runsAtChoice()).toEqual(['MapPage', 'PitchPicker'])
  expect(screen.getByText('On the map: B1')).toBeInTheDocument()
})

test('controlled: the button chooses', () => {
  vi.spyOn(Math, 'random').mockReturnValue(0.8)
  render(<SurprisePage />)
  click('Surprise me')
  expect(chosen()).toBe('B2')
})

test('controlled: when the page ignores onChange, the picker does not move', () => {
  render(<Controlled value="A1" onChange={() => {}} />)
  choose('B1')
  expect(chosen()).toBe('A1')
})

test('both: without a value the picker runs alone, and with one the page decides', () => {
  const onChange = vi.fn()
  const { rerender } = render(<Both key="1" defaultValue="A1" onChange={onChange} />)
  expect(runsAtChoice()).toEqual(['PitchPicker'])
  rerender(<Both key="2" value="A1" onChange={onChange} />)
  choose('B2')
  expect(chosen()).toBe('A1')
  expect(onChange.mock.calls).toEqual([['B1'], ['B2']])
})

test('both: a choice made while the page is loading is lost', () => {
  function LoadingPage() {
    const [pitch, setPitch] = useState<string>()
    return <><Both value={pitch} /><button onClick={() => setPitch('A2')}>Arrive</button></>
  }
  render(<LoadingPage />)
  choose('B1')
  expect(chosen()).toBe('B1')
  click('Arrive')
  expect(chosen()).toBe('A2')
})

test('the field keeps the state, and a form still finds the pitch', () => {
  render(<form aria-label="Booking"><BookingFields /></form>)
  expect(runsAtChoice()).toEqual(['PitchField', 'PitchPicker'])
  expect(Object.fromEntries(new FormData(screen.getByRole<HTMLFormElement>('form')))).toEqual({ pitch: 'B1', nights: '2' })
})
