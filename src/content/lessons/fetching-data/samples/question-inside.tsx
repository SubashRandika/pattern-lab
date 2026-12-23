import { cache } from 'react'
import { db } from './studio'

async function Shelf({ id }: { id: string }) {
  const getMember = cache(() => db.member(id))
  const member = await getMember()
  return <p>Shelf {member.shelf}</p>
}

export default function ShelvesPage() {
  return (
    <main>
      <Shelf id="m1" />
      <Shelf id="m1" />
    </main>
  )
}
