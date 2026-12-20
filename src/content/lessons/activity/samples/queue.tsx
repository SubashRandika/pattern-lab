import { Activity, Suspense, use, useState } from 'react'
import { loadHistory, threads } from './desk-data'

function History({ id }: { id: number }) {
  const messages = use(loadHistory(id))
  return <ul>{messages.map((m, i) => <li key={i}>{m.text}</li>)}</ul>
}

export function Queue() {
  const [at, setAt] = useState(0)
  const shown = threads.slice(at, at + 2) // the conversation in hand, and the next one

  return (
    <>
      <button onClick={() => setAt(at + 1)} disabled={at + 1 >= threads.length}>Take the next conversation</button>
      {shown.map((t, i) => (
        <Activity key={t.id} mode={i === 0 ? 'visible' : 'hidden'}>
          <section aria-label={`Conversation with ${t.customer}`}>
            <h2>{t.subject}</h2>
            <Suspense fallback={<p role="status">Loading the history…</p>}>
              <History id={t.id} />
            </Suspense>
          </section>
        </Activity>
      ))}
    </>
  )
}
