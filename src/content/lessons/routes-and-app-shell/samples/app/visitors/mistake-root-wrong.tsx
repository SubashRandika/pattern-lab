// app/(visitors)/layout.tsx, and there is no app/layout.tsx any more
import type { ReactNode } from 'react'

type Props = { children: ReactNode }

export default function VisitorsLayout({ children }: Props) {
  return (
    <html lang="en">
      <body>
        <header>The Overhang, climbing for everyone</header>
        <main>{children}</main>
      </body>
    </html>
  )
}
