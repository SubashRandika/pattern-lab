import { useState } from 'react'

export function Contact({ send }: { send: (name: string, email: string) => void }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  return (
    <form action={() => send(name, email)}>
      <label>Name <input value={name} onChange={(event) => setName(event.target.value)} /></label>
      <label>Email <input value={email} onChange={(event) => setEmail(event.target.value)} /></label>
      <button>Send</button>
    </form>
  )
}
