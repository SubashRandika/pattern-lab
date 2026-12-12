import { useState } from 'react'

export function Email({ send }: { send: (email: string) => void }) {
  const [email, setEmail] = useState('')
  const [problem, setProblem] = useState('')
  const check = () => {
    if (email === '') return setProblem('Please enter your email.')
    if (!email.includes('@')) return setProblem('This is not an email address.')
    send(email)
  }
  return (
    <div onKeyDown={(event) => { if (event.key === 'Enter') check() }}>
      <label>Email <input value={email} onChange={(event) => setEmail(event.target.value)} /></label>
      <button onClick={check}>Send</button>
      {problem && <p role="alert">{problem}</p>}
    </div>
  )
}
