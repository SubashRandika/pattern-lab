import { Suspense } from 'react'
import { Lifts } from './lifts'
import { SnowReport } from './snow-report'

export default function ResortPage() {
  return (
    <main>
      <h1>Larch Valley</h1>
      <Suspense fallback={<p>Measuring the snow…</p>}>
        <SnowReport slug="larch-valley" />
      </Suspense>
      <Suspense fallback={<p>Asking the lifts…</p>}>
        <Lifts slug="larch-valley" />
      </Suspense>
    </main>
  )
}
