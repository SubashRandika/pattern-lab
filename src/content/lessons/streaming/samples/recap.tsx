import { Suspense } from 'react'
import { getSnow } from './resort'

async function Snow() {
  const [summit] = await getSnow('larch-valley') // Slow
  return <p>Snow on the summit: {summit?.cm} cm</p>
}

export default function ResortPage() {
  return (
    <main>
      <h1>Larch Valley</h1> {/* Sent at once */}
      <Suspense fallback={<p>Measuring the snow…</p>}>
        <Snow /> {/* Follows in the same answer */}
      </Suspense>
    </main>
  )
}
