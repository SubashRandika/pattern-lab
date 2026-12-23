import { Suspense } from 'react'
import { Lifts } from './lifts' // 0.5 s
import { SnowReport } from './snow-report' // 1.5 s

export default function Page() {
  return (
    <main>
      <h1>Today</h1>
      <Suspense fallback={<p>One moment…</p>}>
        <SnowReport slug="larch-valley" />
        <Lifts slug="larch-valley" />
      </Suspense>
    </main>
  )
}
