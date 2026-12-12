import { useState } from 'react'

export function Signup({ save }: { save: (name: string, email: string) => Promise<void> }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')

  return (
    <form onSubmit={(event) => { event.preventDefault(); void save(name, email) }}>
      <input placeholder="Name" value={name} onChange={(event) => setName(event.target.value)} />
      <input placeholder="Email" value={email} onChange={(event) => setEmail(event.target.value)} />
      <button>Sign up</button>
    </form>
  )
}
