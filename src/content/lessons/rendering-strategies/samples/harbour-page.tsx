import { Suspense } from 'react'
import { cacheLife } from 'next/cache'
import { cookies } from 'next/headers'
import { getBookings, getTimetable } from './company'
import { SailingList } from './sailing-list'

// app/harbour/page.tsx, with cacheComponents: true in next.config.ts
export default function HarbourPage() {
  return (
    <main>
      <h1>North Harbour</h1>
      <Suspense fallback={<p>Looking for your trip…</p>}>
        <NextTrip />
      </Suspense>
      <Today />
    </main>
  )
}

async function Today() {
  'use cache'
  cacheLife('days')
  return <SailingList sailings={await getTimetable()} />
}

async function NextTrip() {
  const session = (await cookies()).get('session')?.value
  const [next] = await getBookings(session)
  return <p>{next ? `Your next trip: ${next.trip}` : 'No trip booked yet'}</p>
}
