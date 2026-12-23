import { Suspense } from 'react'
import { ErrorBoundary } from './error-boundary'
import { SnowReport } from './snow-report'

export default function Page() {
  return (
    <main>
      <h1>Broken Peak</h1>
      <p>The village is open all year.</p>
      <ErrorBoundary fallback={<p role="alert">No snow report today.</p>}>
        <Suspense fallback={<p>Measuring the snow…</p>}>
          <SnowReport slug="broken" />
        </Suspense>
      </ErrorBoundary>
    </main>
  )
}
