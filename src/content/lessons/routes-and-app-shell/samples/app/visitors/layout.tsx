// app/(visitors)/layout.tsx
import type { ReactNode } from 'react'

type Props = { children: ReactNode }

export default function VisitorsLayout({ children }: Props) {
  return (
    <>
      <header>The Overhang, climbing for everyone</header>
      <main>{children}</main>
    </>
  )
}
