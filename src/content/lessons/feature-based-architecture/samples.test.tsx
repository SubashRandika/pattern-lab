import { fireEvent, render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, test, vi } from 'vitest'
import { renderServer } from '@/test/render-server'
import BoatsPage from './samples/app/boats/page'
import * as recap from './samples/app/recap'
import { BookingForm as BookingFormByKind } from './samples/by-kind/components/booking-form'
import { SkipperPay as SkipperPayByKind } from './samples/by-kind/components/skipper-pay'
import { hourly } from './samples/by-kind/constants/prices'
import * as boats from './samples/features/boats'
import * as everything from './samples/features/boats/mistake-all-wrong'
import { BookingForm } from './samples/features/bookings'
import { SkipperDay } from './samples/features/skippers/question-spot'
import { SkipperPay } from './samples/features/skippers/skipper-pay'
import * as money from './samples/shared/money'

// What a build does with an index.ts was checked in real builds: see D-113. What the lint rules report is in rules.test.ts.
beforeEach(() => vi.resetModules())
const choose = (kind: string) => fireEvent.change(screen.getByRole('combobox', { name: 'Boat' }), { target: { value: kind } })

describe('the problem', () => {
  test('1: the form works, with five files behind it', () => {
    render(<BookingFormByKind />)
    expect(screen.getByText('Two hours: €24.00')).toBeInTheDocument()
    choose('sailing')
    expect(screen.getByText('Two hours: €80.00')).toBeInTheDocument()
  })
  test('2: a new price for sailing changes what a skipper earns', () => {
    const { rerender } = render(<SkipperPayByKind hours={4} />)
    expect(screen.getByText('You earned €80.00')).toBeInTheDocument()
    vi.spyOn(hourly, 'sailing', 'get').mockReturnValue(44)
    rerender(<SkipperPayByKind key="new" hours={4} />)
    expect(screen.getByText('You earned €88.00')).toBeInTheDocument()
  })
})

describe('by feature', () => {
  test('the booking form shows the price of the boats, and a deposit of its own', () => {
    render(<BookingForm />)
    expect(screen.getByText('Deposit: €20.00')).toBeInTheDocument()
    choose('sailing')
    expect(screen.getByText('Two hours: €80.00')).toBeInTheDocument()
    expect(screen.getByText('Deposit: €40.00')).toBeInTheDocument()
  })
  test('the pay of a skipper does not come from the prices', () => {
    render(<SkipperPay hours={4} />)
    expect(screen.getByText('You earned €80.00')).toBeInTheDocument()
  })
  test('the entry shows three things, and keeps the list of prices', () => {
    expect(Object.keys(boats).sort()).toEqual(['BoatCard', 'BoatPicker', 'priceOf'])
    expect(Object.keys(everything).sort()).toEqual(['BoatCard', 'BoatPicker', 'boatKinds', 'getBoats', 'priceOf'])
    expect(Object.keys(money)).toEqual(['euros'])
  })
  test('the page puts two features together', async () => {
    const { errors, page } = await renderServer(<BoatsPage />)
    expect(errors).toEqual([])
    render(<>{await page()}</>)
    expect(screen.getAllByRole('article').map((card) => card.textContent)).toEqual(['SealNext booking: 14:00', 'HeronNext booking: 16:30'])
  })
  test('the recap: one entry and one page', () => {
    render(<recap.PierPage />)
    expect(screen.getByRole('heading', { name: 'Seal' })).toBeInTheDocument()
    expect(screen.getByText('Next booking: 14:00')).toBeInTheDocument()
  })
  test('the question about the skipper’s day shows what it says', () => {
    render(<SkipperDay hours={2} />)
    expect(screen.getByText('Collect €40.00 at the pier')).toBeInTheDocument()
  })
})

test('two features that import each other work or fail, depending on which is loaded first', async () => {
  await expect(import('./samples/mistake-cycle/features/boats')).rejects.toThrow()
  vi.resetModules()
  const { NextBooking } = await import('./samples/mistake-cycle/features/bookings')
  render(<NextBooking boatId={1} />)
  expect(screen.getByText('Next booking: boat 1, a kayak')).toBeInTheDocument()
})
