import { notFound } from 'next/navigation'
import { Suspense } from 'react'
import { findResort } from './resort'

type Props = { params: Promise<{ slug: string }> }

async function Resort({ params }: Props) {
  const resort = await findResort((await params).slug)
  if (!resort) notFound()
  return <h1>{resort.name}</h1>
}

export default function Page({ params }: Props) {
  return (
    <Suspense fallback={<p>Loading…</p>}>
      <Resort params={params} />
    </Suspense>
  )
}
