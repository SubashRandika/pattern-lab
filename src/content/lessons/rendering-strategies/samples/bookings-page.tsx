import { cookies } from 'next/headers'
import { getBookings } from './company'

// app/bookings/page.tsx
export default async function BookingsPage() {
  const session = (await cookies()).get('session')?.value
  const bookings = await getBookings(session)

  return (
    <main>
      <h1>Your bookings</h1>
      {bookings.length === 0 && <p>You have no bookings.</p>}
      <ul>
        {bookings.map(({ id, trip }) => (
          <li key={id}>{trip}</li>
        ))}
      </ul>
    </main>
  )
}
