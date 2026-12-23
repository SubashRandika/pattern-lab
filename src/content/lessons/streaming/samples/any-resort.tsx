import { notFound } from 'next/navigation'
import { Suspense } from 'react'
import { ErrorBoundary } from './error-boundary'
import { Lifts } from './lifts'
import { findResort } from './resort'
import { SnowReport } from './snow-report'

type Props = { params: Promise<{ slug: string }> }

export default async function ResortPage({ params }: Props) {
  const { slug } = await params
  const resort = await findResort(slug)
  if (!resort) notFound()

  return (
    <main>
      <h1>{resort.name}</h1>
      <ErrorBoundary fallback={<p role="alert">No snow report today.</p>}>
        <Suspense fallback={<p>Measuring the snow…</p>}>
          <SnowReport slug={slug} />
        </Suspense>
      </ErrorBoundary>
      <Suspense fallback={<p>Asking the lifts…</p>}>
        <Lifts slug={slug} />
      </Suspense>
    </main>
  )
}
