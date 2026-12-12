import { useState, type SubmitEvent } from 'react'

/** Stands in for a server. It takes a second, and refuses everybody called Max. */
async function save(name: string) {
  await new Promise((resolve) => setTimeout(resolve, 1000))
  if (name === 'Max') throw new Error('This name is taken.')
}

export function Signup() {
  const [name, setName] = useState('')
  const [status, setStatus] = useState<'editing' | 'sending' | 'done'>('editing')
  const [problem, setProblem] = useState('')

  const submit = async (event: SubmitEvent) => {
    event.preventDefault()
    if (status === 'sending') return
    setStatus('sending')
    setProblem('')
    try {
      await save(name)
      setStatus('done')
    } catch (error) {
      setProblem((error as Error).message)
      setStatus('editing')
    }
  }

  if (status === 'done') return <p role="status">Welcome, {name}!</p>
  return (
    <form onSubmit={submit}>
      <label>Name <input value={name} onChange={(event) => setName(event.target.value)} required /></label>
      <button>{status === 'sending' ? 'Sending…' : 'Sign up'}</button>
      {problem && <p role="alert">{problem}</p>}
    </form>
  )
}
