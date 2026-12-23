import { cache } from 'react'
import { db } from './studio'

const getMember = cache(({ id }: { id: string }) => db.member(id))

async function Name() {
  return <h1>{(await getMember({ id: 'm1' })).name}</h1>
}

async function Shelf() {
  return <p>Shelf {(await getMember({ id: 'm1' })).shelf}</p>
}

export default function ShelfPage() {
  return (
    <main>
      <Name />
      <Shelf />
    </main>
  )
}
