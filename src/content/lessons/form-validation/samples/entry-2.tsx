import { type FormEvent, useState } from 'react'
import { checkEntry, emptyEntry, type Entry, type Errors } from './rules'
import { submitEntry } from './server'

export function EntryForm() {
  const [entry, setEntry] = useState<Entry>(emptyEntry)
  const [errors, setErrors] = useState<Errors>({})
  const [failed, setFailed] = useState(false)
  const set = (name: keyof Entry) => (e: { target: { value: string } }) => setEntry({ ...entry, [name]: e.target.value })

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const found = checkEntry(entry)
    setErrors(found) // kept as they are until the next Send
    if (Object.keys(found).length > 0) return
    setFailed(!(await submitEntry(entry)).ok)
  }

  return (
    <form noValidate onSubmit={send}>
      <label>Name on your bib <input value={entry.bibName} onChange={set('bibName')} /></label>
      {errors.bibName && <p>{errors.bibName}</p>}
      <label>Email <input type="email" value={entry.email} onChange={set('email')} /></label>
      {errors.email && <p>{errors.email}</p>}
      <label>Date of birth <input type="date" value={entry.birthDate} onChange={set('birthDate')} /></label>
      {errors.birthDate && <p>{errors.birthDate}</p>}
      <label>Distance <select value={entry.distance} onChange={set('distance')}><option value="marathon">Marathon</option><option value="10k">10 km</option></select></label>
      {errors.distance && <p>{errors.distance}</p>}
      <label>Emergency phone <input type="tel" value={entry.phone} onChange={set('phone')} /></label>
      {errors.phone && <p>{errors.phone}</p>}
      {failed && <p>Something went wrong.</p>}
      <button>Send my entry</button>
    </form>
  )
}
