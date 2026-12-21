import { type FormEvent, useState } from 'react'

export type Distance = 'marathon' | '10k'
export type Entry = { bibName: string; email: string; birthDate: string; distance: Distance; phone: string }
export type Name = keyof Entry
export type Errors = Partial<Record<Name, string>>
/** Sends an entry. The server runs the same rules, and says when a bib name is taken. */
export type SubmitEntry = (entry: Entry) => Promise<{ ok: true } | { ok: false; errors: Errors }>

export function checkEntry(entry: Entry): Errors {
  const errors: Errors = {}
  if (!entry.bibName.trim()) errors.bibName = 'Enter the name for your bib.'
  if (!entry.email.trim()) errors.email = 'Enter your email address.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(entry.email.trim())) errors.email = 'Enter an email address such as name@example.com.'
  if (!entry.birthDate) errors.birthDate = 'Enter your date of birth.'
  if (!entry.phone.trim()) errors.phone = 'Enter a phone number for emergencies.'
  return errors
}

export function EntryForm({ submitEntry }: { submitEntry: SubmitEntry }) {
  const [entry, setEntry] = useState<Entry>({ bibName: '', email: '', birthDate: '', distance: 'marathon', phone: '' })
  const [errors, setErrors] = useState<Errors>({})
  const [failed, setFailed] = useState(false)
  const [done, setDone] = useState(false)
  const set = (name: Name) => (e: { target: { value: string } }) => setEntry({ ...entry, [name]: e.target.value })

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const found = checkEntry(entry)
    setErrors(found)
    if (Object.keys(found).length > 0) return
    const answer = await submitEntry(entry)
    if (answer.ok) setDone(true)
    else setFailed(true)
  }

  if (done) return <p role="status">Your entry is in. See you on the start line!</p>

  return (
    <form noValidate onSubmit={send}>
      {Object.keys(errors).length > 0 && (
        <ul style={{ color: 'red' }}>{Object.values(errors).map((message) => <li key={message}>{message}</li>)}</ul>
      )}
      {failed && <p>Something went wrong.</p>}
      <label>Name on your bib <input value={entry.bibName} onChange={set('bibName')} /></label>
      <label>Email <input type="email" value={entry.email} onChange={set('email')} /></label>
      <label>Date of birth <input type="date" value={entry.birthDate} onChange={set('birthDate')} /></label>
      <label>
        Distance
        <select value={entry.distance} onChange={set('distance')}>
          <option value="marathon">Marathon</option>
          <option value="10k">10 km</option>
        </select>
      </label>
      <label>Emergency phone <input type="tel" value={entry.phone} onChange={set('phone')} /></label>
      <button>Send my entry</button>
    </form>
  )
}
