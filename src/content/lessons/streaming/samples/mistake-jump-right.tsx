import { Suspense } from 'react'
import { Lifts } from './lifts'

export default function Page() {
  return (
    <main>
      <div style={{ minHeight: '9rem' }}>
        <Suspense fallback={<p>Asking the lifts…</p>}>
          <Lifts slug="larch-valley" />
        </Suspense>
      </div>
      <a href="/tickets">Buy a day ticket</a>
    </main>
  )
}
