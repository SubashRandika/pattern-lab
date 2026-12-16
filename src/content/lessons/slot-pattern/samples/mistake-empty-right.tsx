import type { ReactNode } from 'react'

export function BookPage({ children, notes }: { children: ReactNode; notes?: ReactNode }) {
  return (
    <div className={notes ? 'two-columns' : 'one-column'}>
      <main>{children}</main>
      {notes && <aside aria-label="Notes" className="box">{notes}</aside>}
    </div>
  )
}
