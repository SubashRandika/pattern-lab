import { useState, type SubmitEvent } from 'react'

type Booking = { name: string; guests: number }

/** `save` sends the booking, and throws an error if that fails. */
export function BookingForm({ save }: { save: (booking: Booking) => Promise<void> }) {
  const [name, setName] = useState('')
  const [guests, setGuests] = useState('2')
  const [status, setStatus] = useState<'editing' | 'sending' | 'done' | 'failed'>('editing')

  const submit = async (event: SubmitEvent) => {
    event.preventDefault()
    if (status === 'sending') return
    setStatus('sending')
    try {
      await save({ name: name.trim(), guests: Number(guests) })
      setStatus('done')
      setName('')
      setGuests('2')
    } catch {
      setStatus('failed')
      setName('')
      setGuests('2')
    }
  }

  return (
    <form onSubmit={submit}>
      <label>Name <input value={name} onChange={(event) => setName(event.target.value)} /></label>
      <label>Guests <input inputMode="numeric" value={guests} onChange={(event) => setGuests(event.target.value)} /></label>
      <button>{status === 'sending' ? 'Sending…' : 'Book a table'}</button>
      {status === 'done' && <p role="status">Your table is booked.</p>}
      {status === 'failed' && <p role="alert">That did not work. Please try again.</p>}
    </form>
  )
}
