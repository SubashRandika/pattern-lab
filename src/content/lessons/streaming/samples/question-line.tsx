import { Suspense } from 'react'
import { Lifts } from './lifts'
import { getSnow } from './resort'

export default async function Page() {
  const snow = await getSnow('larch-valley')

  return (
    <main>
      <h1>Larch Valley</h1>
      <Suspense fallback={<p>Asking the lifts…</p>}>
        <Lifts slug="larch-valley" />
      </Suspense>
      <p>Snow on the summit: {snow[0]?.cm} cm</p>
    </main>
  )
}
