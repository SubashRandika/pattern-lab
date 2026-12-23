import { Suspense } from 'react'
import { Lifts } from './lifts'

export default function Page() {
  return (
    <main>
      <Suspense fallback={<p>…</p>}>
        <Lifts slug="larch-valley" />
      </Suspense>
      <a href="/tickets">Buy a day ticket</a>
    </main>
  )
}
