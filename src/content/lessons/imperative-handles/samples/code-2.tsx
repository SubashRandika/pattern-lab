import { useRef, useState, type ChangeEvent, type Ref } from 'react'
import { opens } from './lockers'

type CodeFieldProps = {
  ref: Ref<HTMLFieldSetElement>
  onComplete: (code: string) => void
}

function CodeField({ ref, onComplete }: CodeFieldProps) {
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
    <fieldset ref={ref}>
      <legend>Code</legend>
      {digits.map((digit, index) => (
        <input key={index} aria-label={`Digit ${index + 1}`} size={1}
          value={digit} onChange={(event) => type(index, event)} />
      ))}
    </fieldset>
  )
}

export function LockerPage() {
  const field = useRef<HTMLFieldSetElement>(null)
  const [message, setMessage] = useState('')

  function check(code: string) {
    if (opens(12, code)) return setMessage('Locker 12 is open.')
    setMessage('Wrong code. Try again.')
    const boxes = field.current?.querySelectorAll('input') ?? []
    for (const box of boxes) box.value = ''
    boxes[0]?.focus()
  }

  return (
    <>
      <h1>Locker 12</h1>
      <CodeField ref={field} onComplete={check} />
      <p role="alert">{message}</p>
    </>
  )
}
