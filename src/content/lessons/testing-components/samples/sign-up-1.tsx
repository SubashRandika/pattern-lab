import { useState } from 'react'

export function SignUp() {
  const [name, setName] = useState('')
  const [done, setDone] = useState(false)
  return (
    <section>
      <h2>Beginners</h2>
      <span>Name</span>
      <input className="field-name" value={name} onChange={(e) => setName(e.target.value)} />
      <div className="btn-blue" onClick={() => setDone(true)}>Sign up</div>
      {done && <p className="message-ok">{name} is signed up for Beginners.</p>}
    </section>
  )
}
