import { useState, type FormEvent } from 'react'

export type Course = { name: string; places: number }
export type Swimmer = { name: string; age: number }
type SignUpProps = { course: Course; save(swimmer: Swimmer): void }

export function SignUp({ course, save }: SignUpProps) {
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  if (course.places === 0) return <p>{course.name} is full.</p>

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const name = String(form.get('name'))
    const age = String(form.get('age'))
    setError(age === '' ? 'Enter the swimmer’s age.' : '')
    if (age === '') return
    save({ name, age: Number(age) })
    setMessage(`${name} is signed up for ${course.name}.`)
  }

  return (
    <form onSubmit={submit}>
      <h2>{course.name}</h2>
      <label>Name <input name="name" /></label>
      <label>Age <input name="age" inputMode="numeric" /></label>
      {error && <p role="alert">{error}</p>}
      <button>Sign up</button>
      <p role="status">{message}</p>
    </form>
  )
}
