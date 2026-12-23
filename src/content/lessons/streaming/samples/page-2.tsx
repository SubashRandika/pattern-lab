import { Suspense } from 'react'
import { getLifts, getSnow } from './resort'

export default async function ResortPage() {
  const [lifts, snow] = await Promise.all([
    getLifts('larch-valley'),
    getSnow('larch-valley'),
  ])

  return (
    <main>
      <h1>Larch Valley</h1>
      <Suspense fallback={<p>Measuring the snow…</p>}>
        <p>Snow on the summit: {snow[0]?.cm} cm</p>
      </Suspense>
      <p>{lifts.length} lifts are open</p>
    </main>
  )
}
