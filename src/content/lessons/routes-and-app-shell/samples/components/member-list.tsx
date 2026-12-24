// components/member-list.tsx
import { getMembers } from '../data/hall'

export async function MemberList() {
  const members = await getMembers()
  return (
    <ul>
      {members.map((member) => <li key={member.id}>{member.name}</li>)}
    </ul>
  )
}
