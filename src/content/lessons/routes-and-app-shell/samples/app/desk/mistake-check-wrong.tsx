// app/(desk)/layout.tsx
import type { ReactNode } from 'react'
import { MenuLink } from '../../components/menu-link'
import { requireStaff } from '../../data/session'

type Props = { children: ReactNode }

export default async function DeskLayout({ children }: Props) {
  await requireStaff()
  return (
    <>
      <nav aria-label="Desk">
        <MenuLink href="/members">Members</MenuLink>
        <MenuLink href="/classes">Classes</MenuLink>
      </nav>
      <main>{children}</main>
    </>
  )
}
