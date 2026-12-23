import { Suspense } from 'react'
import { cookies } from 'next/headers'

export default function HarbourPage() {
  return (
    <Suspense fallback={<p>Loading…</p>}>
      <Harbour />
    </Suspense>
  )
}

async function Harbour() {
  const name = (await cookies()).get('name')?.value
  return (
    <main>
      <h1>North Harbour</h1>
      <p>Hello {name ?? 'traveller'}</p>
      <p>The ticket office opens at 07:00.</p>
    </main>
  )
}
