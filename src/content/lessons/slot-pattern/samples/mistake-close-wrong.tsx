import type { ReactNode } from 'react'

function Panel({ title, close }: { title: string; close: ReactNode }) {
  return <section aria-label={title}><h2>{title}</h2>{close}</section>
}

export function Filters({ onClose }: { onClose: () => void }) {
  return <Panel title="Filters" close={<span onClick={onClose}>✕</span>} />
}
