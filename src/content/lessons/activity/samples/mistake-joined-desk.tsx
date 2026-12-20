import { Activity, useState } from 'react'
import { threads } from './desk-data'
import { Greeting } from './mistake-joined-wrong'

/** The desk that shows the wrong Greeting, for the tests. */
export function SupportDesk() {
  const [activeId, setActiveId] = useState(1)
  return (
    <>
      <nav aria-label="Conversations">
        {threads.map((t) => <button key={t.id} onClick={() => setActiveId(t.id)}>{t.customer}</button>)}
      </nav>
      {threads.map((t) => (
        <Activity key={t.id} mode={t.id === activeId ? 'visible' : 'hidden'}>
          <Greeting thread={t} />
        </Activity>
      ))}
    </>
  )
}
