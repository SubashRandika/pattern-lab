import { useState, type ChangeEvent } from 'react'
import { opens } from './lockers'

type CodeFieldProps = { onComplete: (code: string) => void }

function CodeField({ onComplete }: CodeFieldProps) {
  const [digits, setDigits] = useState(['', '', '', ''])

  function type(index: number, event: ChangeEvent<HTMLInputElement>) {
    const digit = event.target.value
    if (!/^\d?$/.test(digit)) return
    const next = digits.with(index, digit)
    setDigits(next)
    const after = event.target.nextElementSibling
    if (digit && after instanceof HTMLInputElement) after.focus()
    if (!next.includes('')) onComplete(next.join(''))
  }

  return (
    <fieldset>
      <legend>Code</legend>
      {digits.map((digit, index) => (
        <input key={index} aria-label={`Digit ${index + 1}`} size={1}
          value={digit} onChange={(event) => type(index, event)} />
      ))}
    </fieldset>
  )
}

export function LockerPage() {
  const [message, setMessage] = useState('')

  function check(code: string) {
    const right = opens(12, code)
    setMessage(right ? 'Locker 12 is open.' : 'Wrong code. Try again.')
  }

  return (
    <>
      <h1>Locker 12</h1>
      <CodeField onComplete={check} />
      <p role="alert">{message}</p>
    </>
  )
}
