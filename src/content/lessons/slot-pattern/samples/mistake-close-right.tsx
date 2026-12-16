import type { ReactNode } from 'react'

function Panel({ title, closeIcon = '✕', onClose }: { title: string; closeIcon?: ReactNode; onClose: () => void }) {
  return (
    <section aria-label={title}>
      <h2>{title}</h2>
      <button aria-label={`Close ${title}`} onClick={onClose}>{closeIcon}</button>
    </section>
  )
}

export function Filters({ onClose }: { onClose: () => void }) {
  return <Panel title="Filters" closeIcon="⨯" onClose={onClose} />
}
