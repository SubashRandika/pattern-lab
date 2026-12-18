import { useEffect, useState } from 'react'

type User = { id: string; name: string }
type Api = { user: () => Promise<User>; gardens: (userId: string) => Promise<string[]> }

function useUser(api: Api) {
  const [user, setUser] = useState<User>()
  useEffect(() => {
    let current = true
    api.user().then((found) => { if (current) setUser(found) })
    return () => { current = false }
  }, [api])
  return user
}

function useGardens(api: Api, userId: string | undefined) {
  const [loaded, setLoaded] = useState<{ for: string; names: string[] }>()
  useEffect(() => {
    if (!userId) return
    let current = true
    api.gardens(userId).then((names) => { if (current) setLoaded({ for: userId, names }) })
    return () => { current = false }
  }, [api, userId])
  return loaded && loaded.for === userId ? loaded.names : undefined
}

export function MyGardens({ api }: { api: Api }) {
  const user = useUser(api)
  const gardens = useGardens(api, user?.id)

  if (!user) return <p>Loading…</p>
  return (
    <section>
      <h2>{user.name}’s gardens</h2>
      {gardens ? <ul>{gardens.map((name) => <li key={name}>{name}</li>)}</ul> : <p>Loading the gardens…</p>}
    </section>
  )
}
