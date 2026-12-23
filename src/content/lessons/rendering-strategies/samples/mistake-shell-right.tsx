import { Suspense } from 'react'
import { cookies } from 'next/headers'

export default function HarbourPage() {
  return (
    <main>
      <h1>North Harbour</h1>
      <Suspense fallback={<p>Hello</p>}>
        <Greeting />
      </Suspense>
      <p>The ticket office opens at 07:00.</p>
    </main>
  )
}

async function Greeting() {
  const name = (await cookies()).get('name')?.value
  return <p>Hello {name ?? 'traveller'}</p>
}
