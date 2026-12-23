import { useRef, useState } from 'react'
import { CodeField, type CodeHandle } from './code-field'
import { lockers, opens } from './lockers'

export function LockerPage() {
  const field = useRef<CodeHandle>(null)
  const [locker, setLocker] = useState(12)
  const [open, setOpen] = useState(false)
  const [message, setMessage] = useState('')

  function choose(number: number) {
    setLocker(number)
    field.current?.focus()
  }

  function check(code: string) {
    if (opens(locker, code)) return setOpen(true)
    setMessage(`Wrong code for locker ${locker}. Try again.`)
    field.current?.clear()
  }

  if (open) return <p role="status">Locker {locker} is open.</p>

  return (
    <>
      <h1>Your luggage</h1>
      {lockers.map((number) => (
        <button key={number} aria-pressed={number === locker}
          onClick={() => choose(number)}>
          Locker {number}
        </button>
      ))}
      <CodeField ref={field} onComplete={check} />
      <p role="alert">{message}</p>
    </>
  )
}
