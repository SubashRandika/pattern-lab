import { useState, type FormEvent } from 'react'
import type { SignUp as Real } from './samples/sign-up'

type Bug = 'div for a button' | 'short names only' | 'no age check' | 'saves nothing' | 'ignores a full course'

/** The sign-up with one bug, to prove that a sample test notices it, or does not. */
export const broken = (bug: Bug): typeof Real => function SignUp({ course, save }) {
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  if (course.places === 0 && bug !== 'ignores a full course') return <p>{course.name} is full.</p>

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const missing = form.get('age') === '' && bug !== 'no age check'
    setError(missing ? 'Enter the swimmer’s age.' : '')
    if (missing) return
    if (bug !== 'saves nothing') save({ name: String(form.get('name')), age: Number(form.get('age')) })
    setMessage(`${String(form.get('name'))} is signed up for ${course.name}.`)
  }

  return (
    <form onSubmit={submit}>
      <label>Name <input name="name" maxLength={bug === 'short names only' ? 10 : undefined} /></label>
      <label>Age <input name="age" /></label>
      {error && <p role="alert">{error}</p>}
      {bug === 'div for a button' ? <div>Sign up</div> : <button>Sign up</button>}
      <p role="status">{message}</p>
    </form>
  )
}
