import { Suspense } from 'react'
import { getMember } from './member'

export default function StudioPage() {
  return <Sidebar />
}

function Sidebar() {
  return (
    <aside>
      <a href="/kiln">Kiln</a>
      <Suspense fallback={<p>Your shelf</p>}>
        <Shelf />
      </Suspense>
    </aside>
  )
}

async function Shelf() {
  const member = await getMember()
  return <p>Your shelf: {member.shelf}</p>
}
