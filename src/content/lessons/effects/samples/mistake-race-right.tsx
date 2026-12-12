import { useEffect, useState } from 'react'

export function Team({ id, load }: { id: number; load: (id: number) => Promise<string> }) {
  const [name, setName] = useState('')
  useEffect(() => {
    let current = true
    load(id).then((answer) => { if (current) setName(answer) })
    return () => { current = false }
  }, [id, load])
  return <p>Team {id}: {name}</p>
}
