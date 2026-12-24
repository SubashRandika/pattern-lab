// components/shell.tsx
import Link from 'next/link'
import type { ReactNode } from 'react'
import { MemberSearch } from './member-search'

type ShellProps = { active: 'members' | 'classes'; children: ReactNode }

export function Shell({ active, children }: ShellProps) {
  const mark = (name: string) => (name === active ? 'page' : undefined)
  return (
    <>
      <header>
        <MemberSearch />
        <nav aria-label="Desk">
          <Link href="/members" aria-current={mark('members')}>Members</Link>
          <Link href="/classes" aria-current={mark('classes')}>Classes</Link>
        </nav>
      </header>
      <main>{children}</main>
    </>
  )
}
