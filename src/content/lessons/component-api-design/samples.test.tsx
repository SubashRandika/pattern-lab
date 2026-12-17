import { createRef, useState, type ComponentProps } from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, test, vi } from 'vitest'
import { HotelBill as DefaultRight, NewYorkBill } from './samples/mistake-default-right'
import { HotelBill as DefaultWrong } from './samples/mistake-default-wrong'
import { TripNote as EarlyRight } from './samples/mistake-early-right'
import { TripNote as EarlyWrong } from './samples/mistake-early-wrong'
import { Arrival as ErrorRight } from './samples/mistake-error-right'
import { Arrival as ErrorWrong } from './samples/mistake-error-wrong'
import { Total as NoRight } from './samples/mistake-no-right'
import { Total as NoWrong } from './samples/mistake-no-wrong'
import { TextField as RestRight } from './samples/mistake-rest-right'
import { TextField as RestWrong } from './samples/mistake-rest-wrong'
import { MoneyField } from './samples/money-field'
import { TripPage as Page1 } from './samples/page-1'
import { TripPage as Page2 } from './samples/page-2'
import { TripPage as Page3 } from './samples/page-3'
import { Dinner } from './samples/question-no'
import { Receipts } from './samples/question-rest'
import { App as Recap } from './samples/recap'
import { MoneyField as Renamed } from './samples/rename'
import { TripPage as Wish } from './samples/wish'

const none = () => {}
const field = () => screen.getByRole('textbox')

/** A page that keeps the amount, and reports each change. */
function Page({ change = none, ...rest }: Omit<ComponentProps<typeof MoneyField>, 'label' | 'value' | 'onValueChange'> & { change?: (value: number | null) => void }) {
  const [value, setValue] = useState<number | null>(null)
  return <MoneyField {...rest} label="Hotel" value={value} onValueChange={(next) => { setValue(next); change(next) }} />
}

describe('the problem', () => {
  test('the first version works for those who know its names', async () => {
    render(<Page1 />)
    await userEvent.type(screen.getByRole('spinbutton', { name: 'Hotel' }), '120')
    expect(screen.getByRole('spinbutton')).toHaveValue(120)
    expect(screen.getByRole('spinbutton')).toBeRequired()
  })
  test('a page finds the field through its markup', async () => {
    render(<Page2 />)
    await userEvent.click(screen.getByRole('button', { name: 'Go to the mistake' }))
    expect(screen.getByRole('spinbutton')).toHaveFocus()
  })
  test.each([['120', 120], ['1200', 1200], ['12000', NaN]])('with version 2, a hotel for %s is saved as %d', async (typed, saved) => {
    const save = vi.fn()
    render(<Page3 onSave={save} />)
    await userEvent.type(field(), typed)
    expect(field()).toHaveValue(Number(typed).toLocaleString('en'))
    await userEvent.click(screen.getByRole('button', { name: 'Save' }))
    expect(save).toHaveBeenCalledWith(saved)
  })
})

describe('implementations', () => {
  test('the page gets numbers, whatever the field shows', async () => {
    const change = vi.fn()
    render(<Page change={change} />)
    await userEvent.type(field(), '12000')
    expect(change).toHaveBeenLastCalledWith(12000)
    await userEvent.tab()
    expect(field()).toHaveValue('12,000')
    await userEvent.type(field(), '.5')
    expect(change).toHaveBeenLastCalledWith(12000.5)
    await userEvent.clear(field())
    expect(change).toHaveBeenLastCalledWith(null)
    await userEvent.type(field(), 'x')
    expect(change).toHaveBeenLastCalledWith(null)
    await userEvent.tab()
    expect(field()).toHaveValue('')
  })
  test('everything else reaches the input, with its ref', async () => {
    const [blur, input] = [vi.fn(), createRef<HTMLInputElement>()]
    render(<Page name="hotel" required placeholder="0" className="wide" onBlur={blur} ref={input} />)
    expect(field()).toBe(input.current)
    expect(field()).toBeRequired()
    expect(field()).toHaveAttribute('name', 'hotel')
    expect(field()).toHaveClass('wide')
    await userEvent.click(field())
    await userEvent.tab()
    expect(blur).toHaveBeenCalledOnce()
  })
  test('an error is marked, and belongs to the field', () => {
    const { rerender } = render(<Page aria-describedby="help" />)
    expect(field()).not.toHaveAttribute('aria-invalid')
    expect(field()).toHaveAttribute('aria-describedby', 'help')
    rerender(<Page error="Enter the amount on the bill." />)
    expect(field()).toBeInvalid()
    expect(field()).toHaveAccessibleDescription('Enter the amount on the bill.')
    expect(field()).toHaveAccessibleName('Hotel, EUR')
  })
  test('the page that was written first works', async () => {
    render(<Wish />)
    const hotel = screen.getByRole('textbox', { name: 'Hotel, GBP' })
    await userEvent.click(screen.getByRole('button', { name: 'Go to the mistake' }))
    expect(hotel).toHaveFocus()
    await userEvent.keyboard('80')
    expect(hotel).not.toBeInvalid()
    expect(screen.getByRole('textbox', { name: 'Meals, EUR' })).toHaveAttribute('name', 'meals')
  })
  test('the types refuse what the field looks after itself', () => {
    const props = { label: 'Hotel', value: 1, onValueChange: none }
    render(
      <>
        {/* @ts-expect-error The field has a type of its own. */}
        <MoneyField {...props} type="number" />
        {/* @ts-expect-error Every field needs a label. */}
        <MoneyField value={1} onValueChange={none} />
      </>,
    )
    expect(screen.getAllByRole('spinbutton')).toHaveLength(1)
  })
  test('the old name still works, and the new one wins', () => {
    const props = { value: 1, onValueChange: none }
    render(<><Renamed {...props} label="Old" cur="GBP" /><Renamed {...props} label="New" currency="SEK" /><Renamed {...props} label="Both" cur="GBP" currency="SEK" /><Renamed {...props} label="None" /></>)
    for (const name of ['Old, GBP', 'New, SEK', 'Both, SEK', 'None, EUR']) expect(screen.getByRole('textbox', { name })).toBeVisible()
  })
  test('the recap works', () => {
    render(<Recap />)
    expect(screen.getByRole('spinbutton', { name: 'Hotel' })).toBeRequired()
  })
})

describe('mistakes', () => {
  test('a name on the box is not sent with the form, and one on the input is', () => {
    const sent = (Field: typeof RestRight | typeof RestWrong) => {
      const { container, unmount } = render(<form><Field label="Reason" name="reason" /></form>)
      const names = [...new FormData(container.querySelector('form')!).keys()]
      unmount()
      return names
    }
    expect(sent(RestWrong)).toEqual([])
    expect(sent(RestRight)).toEqual(['reason'])
  })
  test('another default shows another price', () => {
    const { container } = render(<><DefaultWrong />|<DefaultRight />|<NewYorkBill /></>)
    expect(container).toHaveTextContent('$240.00|€240.00|$240.00')
  })
  test('both totals are the same', () => {
    const { container } = render(<><NoWrong />|<NoRight /></>)
    expect(container).toHaveTextContent('€119.60|€119.60')
  })
  test('only the sentence reaches a screen reader', () => {
    const { unmount } = render(<ErrorWrong />)
    expect(screen.getByLabelText('Arrival')).not.toBeInvalid()
    unmount()
    render(<ErrorRight />)
    expect(screen.getByLabelText('Arrival')).toBeInvalid()
    expect(screen.getByLabelText('Arrival')).toHaveAccessibleDescription('Choose a day after the departure.')
  })
  test('both notes are the same field', () => {
    render(<><EarlyWrong /><EarlyRight /></>)
    const [wrong, right] = screen.getAllByRole('textbox', { name: 'Reason' })
    expect(wrong!.outerHTML).toBe(right!.outerHTML)
  })
})

describe('questions', () => {
  test('dinner has a tip and no tax', () => {
    const { container } = render(<Dinner />)
    expect(container).toHaveTextContent(/^Total 80, plus a tip$/)
  })
  test('the switch is not disabled', async () => {
    const log = vi.spyOn(console, 'log').mockImplementation(none)
    render(<Receipts />)
    expect(screen.getByRole('switch', { name: 'Keep receipts' })).toBeEnabled()
    await userEvent.click(screen.getByRole('switch'))
    expect(log).toHaveBeenCalledWith(false)
  })
})
