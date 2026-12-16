import type { ReactNode } from 'react'

// app/dashboard/layout.tsx, beside the folders @loans and @members
export default function Layout({ children, loans, members }: { children: ReactNode; loans: ReactNode; members: ReactNode }) {
  return (
    <div className="dashboard">
      <main>{children}</main>
      <section aria-label="Loans">{loans}</section>
      <section aria-label="Members">{members}</section>
    </div>
  )
}
