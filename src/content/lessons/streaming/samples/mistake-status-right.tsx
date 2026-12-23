import { notFound } from 'next/navigation'
import { Suspense } from 'react'
import { findResort } from './resort'
import { SnowReport } from './snow-report'

type Props = { params: Promise<{ slug: string }> }

export default async function Page({ params }: Props) {
  const resort = await findResort((await params).slug)
  if (!resort) notFound()

  return (
    <main>
      <h1>{resort.name}</h1>
      <Suspense fallback={<p>Measuring the snow…</p>}>
        <SnowReport slug={resort.slug} />
      </Suspense>
    </main>
  )
}
