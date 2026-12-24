// app/(desk)/members/page.tsx
import { MemberList } from '../../../components/member-list'
import { requireStaff } from '../../../data/session'

export default async function MembersPage() {
  await requireStaff()
  return (
    <>
      <h1>Members</h1>
      <MemberList />
    </>
  )
}
