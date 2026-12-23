import { Suspense } from 'react'
import { SnowReport } from './snow-report'

// error.tsx stands next to this page.
export default function Page() {
  return (
    <main>
      <h1>Broken Peak</h1>
      <p>The village is open all year.</p>
      <Suspense fallback={<p>Measuring the snow…</p>}>
        <SnowReport slug="broken" />
      </Suspense>
    </main>
  )
}
