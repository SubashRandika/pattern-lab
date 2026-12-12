import { useEffect, useState } from 'react'

type Person = { id: number; name: string }
type ProfileProps = { id: number; load: (id: number) => Promise<Person> }

export function Profile({ id, load }: ProfileProps) {
  const [answer, setAnswer] = useState<Person | null>(null)

  useEffect(() => {
    let current = true
    load(id).then((person) => { if (current) setAnswer(person) })
    return () => { current = false }
  }, [id, load])

  return <p>{answer?.id === id ? answer.name : 'Loading…'}</p>
}
