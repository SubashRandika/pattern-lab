import { useEffect, useState } from 'react'

export function Team({ id, load }: { id: number; load: (id: number) => Promise<string> }) {
  const [name, setName] = useState('')
  useEffect(() => {
    load(id).then(setName)
  }, [id, load])
  return <p>Team {id}: {name}</p>
}
