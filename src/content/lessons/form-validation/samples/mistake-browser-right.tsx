import { useState } from 'react'
import { checkEntry, emptyEntry, type Entry } from './rules'

export function EntryForm() {
  const [entry, setEntry] = useState<Entry>(emptyEntry)
  const [sent, setSent] = useState(false)
  const errors = sent ? checkEntry(entry) : {}

  return (
    <form noValidate onSubmit={(e) => { e.preventDefault(); setSent(true) }}>
      <label>Name on your bib <input required value={entry.bibName} onChange={(e) => setEntry({ ...entry, bibName: e.target.value })} /></label>
      {errors.bibName && <p>{errors.bibName}</p>}
      <label>Email <input type="email" required value={entry.email} onChange={(e) => setEntry({ ...entry, email: e.target.value })} /></label>
      {errors.email && <p>{errors.email}</p>}
      <button>Send my entry</button>
    </form>
  )
}
