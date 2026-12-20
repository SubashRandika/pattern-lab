import type { Thread } from './desk-data'

export function Tabs({ threads, activeId, onOpen }: { threads: Thread[]; activeId: number; onOpen: (id: number) => void }) {
  return (
    <nav aria-label="Conversations">
      {threads.map((t) => (
        <button key={t.id} aria-current={t.id === activeId} onClick={() => onOpen(t.id)}>{t.customer}</button>
      ))}
    </nav>
  )
}
