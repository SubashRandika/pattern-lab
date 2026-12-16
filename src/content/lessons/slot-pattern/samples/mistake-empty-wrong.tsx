import type { ReactNode } from 'react'

export function BookPage({ children, notes }: { children: ReactNode; notes?: ReactNode }) {
  return (
    <div className="two-columns">
      <main>{children}</main>
      <aside aria-label="Notes" className="box">{notes}</aside>
    </div>
  )
}
