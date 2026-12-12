import { useState } from 'react'

const Open = ({ name, onOpen }: { name: string; onOpen: (name: string) => void }) => (
  <button onClick={() => onOpen(name)}>{name}</button>
)

export function Recipes() {
  const [page, setPage] = useState<{ chosen: string; seen: string[] }>({ chosen: '', seen: [] })
  const open = (name: string) => setPage((now) => ({ chosen: name, seen: [...now.seen, name] }))
  return <><Open name="Soup" onOpen={open} /><p>Seen: {page.seen.join(', ') || 'nothing'}</p></>
}
