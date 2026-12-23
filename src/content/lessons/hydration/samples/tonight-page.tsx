import { Suspense } from 'react'
import { BookingForm } from './booking-form'
import { Countdown } from './countdown'
import { SkyMap } from './sky-map'

export default function TonightPage() {
  return (
    <main>
      <h1>Tonight at the observatory</h1>
      <Countdown opens="2026-12-23T21:00:00Z" />
      <Suspense fallback={<p>Loading the map…</p>}>
        <SkyMap />
      </Suspense>
      <Suspense fallback={<p>Loading the form…</p>}>
        <BookingForm />
      </Suspense>
    </main>
  )
}
