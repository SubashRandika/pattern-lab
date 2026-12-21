import { type FormEvent, useRef, useState } from 'react'
import { Field } from './field'
import { checkEntry, emptyEntry, type Entry, type Errors, type Field as Name, firstToFix } from './rules'
import { submitEntry } from './server'

type Control = HTMLInputElement | HTMLSelectElement | null

export function EntryForm() {
  const [entry, setEntry] = useState<Entry>(emptyEntry)
  const [left, setLeft] = useState<Name[]>([]) // the fields the runner has left at least once
  const [sent, setSent] = useState(false) // whether Send was pressed
  const [fromServer, setFromServer] = useState<Errors>({})
  const [status, setStatus] = useState<'editing' | 'sending' | 'done'>('editing')
  const controls = useRef<Partial<Record<Name, Control>>>({})

  // Worked out at every render, so a message goes as soon as its field is right.
  const errors: Errors = { ...fromServer, ...checkEntry(entry) }
  const shown = (name: Name) => (sent || left.includes(name) ? errors[name] : undefined)

  function change(name: Name, value: string) {
    setEntry({ ...entry, [name]: value })
    setFromServer({ ...fromServer, [name]: undefined }) // the server's answer was about the old value
  }
  const leave = (name: Name) => !left.includes(name) && setLeft([...left, name])

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSent(true)
    const first = firstToFix(errors)
    if (first) return controls.current[first]?.focus()
    setStatus('sending')
    const answer = await submitEntry(entry)
    if (answer.ok) return setStatus('done')
    setFromServer(answer.errors)
    setStatus('editing')
    const firstFromServer = firstToFix(answer.errors)
    if (firstFromServer) controls.current[firstFromServer]?.focus()
  }

  if (status === 'done') return <p role="status">Your entry is in. See you on the start line!</p>

  const text = (name: Exclude<Name, 'distance'>, label: string, type = 'text') => (
    <Field label={label} error={shown(name)}>
      {(control) => (
        <input {...control} ref={(el) => { controls.current[name] = el }} type={type} value={entry[name]}
          onChange={(e) => change(name, e.target.value)} onBlur={() => leave(name)} />
      )}
    </Field>
  )

  return (
    <form noValidate onSubmit={send}>
      {text('bibName', 'Name on your bib')}
      {text('email', 'Email', 'email')}
      {text('birthDate', 'Date of birth', 'date')}
      <Field label="Distance" error={shown('distance')}>
        {(control) => (
          <select {...control} ref={(el) => { controls.current.distance = el }} value={entry.distance}
            onChange={(e) => change('distance', e.target.value)} onBlur={() => leave('distance')}>
            <option value="marathon">Marathon</option>
            <option value="10k">10 km</option>
          </select>
        )}
      </Field>
      {text('phone', 'Emergency phone', 'tel')}
      <button disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send my entry'}</button>
    </form>
  )
}
