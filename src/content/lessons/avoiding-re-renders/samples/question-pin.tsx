import { useState, type ReactNode } from 'react'

function Card({ body }: { body: () => ReactNode }) {
  const [pinned, setPinned] = useState(false)
  return (
    <section style={{ borderWidth: pinned ? 4 : 1 }}>
      <button aria-pressed={pinned} onClick={() => setPinned(!pinned)}>Pin</button>
      {body()}
    </section>
  )
}

function Chart() {
  return <svg role="img" aria-label="Sales" />
}

export function Page() {
  return <Card body={() => <Chart />} />
}
