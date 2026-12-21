import { type FormEvent, type ReactNode, useId, useRef, useState } from 'react'

export type Distance = 'marathon' | '10k'
export type Entry = { bibName: string; email: string; birthDate: string; distance: Distance; phone: string }
export type Name = keyof Entry
export type Errors = Partial<Record<Name, string>>
/** Sends an entry. The server runs the same rules, and says when a bib name is taken. */
export type SubmitEntry = (entry: Entry) => Promise<{ ok: true } | { ok: false; errors: Errors }>

const fields: Name[] = ['bibName', 'email', 'birthDate', 'distance', 'phone']
const raceDay = '2027-04-25'

function ageOn(day: string, birthDate: string): number {
  const [y1, m1, d1] = day.split('-').map(Number) as [number, number, number]
  const [y2, m2, d2] = birthDate.split('-').map(Number) as [number, number, number]
  return y1 - y2 - (m1 < m2 || (m1 === m2 && d1 < d2) ? 1 : 0)
}

export function checkEntry(entry: Entry): Errors {
  const errors: Errors = {}
  if (!entry.bibName.trim()) errors.bibName = 'Enter the name for your bib.'
  if (!entry.email.trim()) errors.email = 'Enter your email address.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(entry.email.trim())) errors.email = 'Enter an email address such as name@example.com.'
  if (!entry.birthDate) errors.birthDate = 'Enter your date of birth.'
  else if (entry.distance === 'marathon' && ageOn(raceDay, entry.birthDate) < 18) {
    errors.distance = 'Runners under 18 on race day can enter the 10 km, not the marathon.'
  }
  if (!entry.phone.trim()) errors.phone = 'Enter a phone number for emergencies.'
  return errors
}

type ControlProps = { id: string; 'aria-invalid': boolean; 'aria-describedby': string | undefined }

function Field({ label, error, children }: { label: string; error?: string; children: (control: ControlProps) => ReactNode }) {
  const id = useId()
  return (
    <div>
      <label htmlFor={id}>{label}</label>
      {children({ id, 'aria-invalid': Boolean(error), 'aria-describedby': error ? `${id}-error` : undefined })}
      {error && <p id={`${id}-error`}>{error}</p>}
    </div>
  )
}

export function EntryForm({ submitEntry }: { submitEntry: SubmitEntry }) {
  const [entry, setEntry] = useState<Entry>({ bibName: '', email: '', birthDate: '', distance: 'marathon', phone: '' })
  const [left, setLeft] = useState<Name[]>([])
  const [sent, setSent] = useState(false)
  const [fromServer, setFromServer] = useState<Errors>({})
  const [status, setStatus] = useState<'editing' | 'sending' | 'done'>('editing')
  const controls = useRef<Partial<Record<Name, HTMLInputElement | HTMLSelectElement | null>>>({})

  const errors: Errors = { ...fromServer, ...checkEntry(entry) }
  const [found, setFound] = useState<Errors>({})
  const shown = (name: Name) => (fromServer[name] ?? found[name])
  const firstToFix = (found: Errors) => fields.find((f) => found[f])

  function change(name: Name, value: string) {
    setEntry({ ...entry, [name]: value })
    setFromServer({ ...fromServer, [name]: undefined })
  }
  const leave = (name: Name) => {
    if (!left.includes(name)) setLeft([...left, name])
    setFound({ ...found, [name]: errors[name] })
  }

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSent(true)
    setFound(errors)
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
