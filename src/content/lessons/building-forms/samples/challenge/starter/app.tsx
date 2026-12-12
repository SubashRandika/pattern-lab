import { BookingForm } from './booking'

/** Stands in for a server. It takes a second, and has no table for more than six. */
async function save(booking: { name: string; guests: number }) {
  console.log('Sending', booking)
  await new Promise((resolve) => setTimeout(resolve, 1000))
  if (booking.guests > 6) throw new Error('No table is free.')
}

export function App() {
  return <BookingForm save={save} />
}
