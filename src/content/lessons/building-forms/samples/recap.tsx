import { useState } from 'react'

export function Signup({ save }: { save: (email: string) => Promise<void> }) {
  const [status, setStatus] = useState<'editing' | 'sending' | 'done' | 'failed'>('editing')

  return (
    <form onSubmit={(event) => {
      event.preventDefault()
      if (status === 'sending') return
      setStatus('sending')
      const email = String(new FormData(event.currentTarget).get('email'))
      save(email).then(() => setStatus('done'), () => setStatus('failed'))
    }}>
      <label>Email <input name="email" type="email" required /></label>
      <button>{status === 'sending' ? 'Sending…' : 'Sign up'}</button>
      {status === 'done' && <p role="status">Welcome!</p>}
      {status === 'failed' && <p role="alert">That did not work. Please try again.</p>}
    </form>
  )
}
