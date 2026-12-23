import { getMember } from './member'
import type { Member } from './studio'

export default async function StudioPage() {
  const member = await getMember()
  return <Sidebar member={member} />
}

function Sidebar({ member }: { member: Member }) {
  return (
    <aside>
      <a href="/kiln">Kiln</a>
      <Shelf member={member} />
    </aside>
  )
}

function Shelf({ member }: { member: Member }) {
  return <p>Your shelf: {member.shelf}</p>
}
