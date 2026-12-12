import { useState } from 'react'

export function Signup({ save }: { save: (name: string, email: string) => Promise<void> }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  const submit = () => {
    setName('')
    setEmail('')
    save(name, email).then(() => setMessage('Welcome!'), () => setMessage('Something went wrong.'))
  }

  return (
    <form onSubmit={(event) => { event.preventDefault(); submit() }}>
      <input placeholder="Name" value={name} onChange={(event) => setName(event.target.value)} />
      <input placeholder="Email" value={email} onChange={(event) => setEmail(event.target.value)} />
      <button>Sign up</button>
      <p>{message}</p>
    </form>
  )
}
