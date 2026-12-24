// app/booking/booking.tsx
'use client'
import { createContext, use, useState, type ReactNode } from 'react'
import { NotifyContext } from './notices'

type Booking = { place: string; setPlace: (place: string) => void }
const BookingContext = createContext<Booking | null>(null)

export function BookingProvider({ children }: { children: ReactNode }) {
  const [place, setPlace] = useState('')
  return (
    <BookingContext value={{ place, setPlace }}>{children}</BookingContext>
  )
}

export function useBooking() {
  const booking = use(BookingContext)
  if (!booking) throw new Error('useBooking needs a BookingProvider')
  return booking
}

export function PlaceStep() {
  const { place, setPlace } = useBooking()
  const notify = use(NotifyContext)
  return (
    <form action={() => notify('booked')}>
      <label>
        Meeting place
        <input value={place} onChange={(e) => setPlace(e.target.value)} />
      </label>
      <button>Book</button>
    </form>
  )
}
