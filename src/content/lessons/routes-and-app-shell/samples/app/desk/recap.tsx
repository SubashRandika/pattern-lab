// app/(desk)/layout.tsx
import type { ReactNode } from 'react'
import { MemberList } from '../../components/member-list'
import { MemberSearch } from '../../components/member-search'
import { MenuLink } from '../../components/menu-link'
import { requireStaff } from '../../data/session'

export function DeskLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <MemberSearch />
      <MenuLink href="/members">Members</MenuLink>
      <main>{children}</main>
    </>
  )
}

// app/(desk)/members/page.tsx
export async function MembersPage() {
  await requireStaff()
  return <MemberList />
}
