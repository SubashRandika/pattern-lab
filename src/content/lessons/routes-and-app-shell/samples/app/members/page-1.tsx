// app/members/page.tsx
import { MemberList } from '../../components/member-list'
import { Shell } from '../../components/shell-1'

export default function MembersPage() {
  return (
    <Shell active="members">
      <h1>Members</h1>
      <MemberList />
    </Shell>
  )
}
