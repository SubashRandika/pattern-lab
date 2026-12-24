// app/(desk)/layout.tsx
import type { ReactNode } from 'react'
import { MemberSearch } from '../../components/member-search'
import { MenuLink } from '../../components/menu-link'

type Props = { children: ReactNode }

export default function DeskLayout({ children }: Props) {
  return (
    <>
      <header>
        <MemberSearch />
        <nav aria-label="Desk">
          <MenuLink href="/members">Members</MenuLink>
          <MenuLink href="/classes">Classes</MenuLink>
        </nav>
      </header>
      <main>{children}</main>
    </>
  )
}
