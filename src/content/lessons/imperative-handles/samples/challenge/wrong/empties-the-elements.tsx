import { useImperativeHandle, useRef, useState } from 'react'
import type { ChangeEvent, Ref } from 'react'

const empty = ['', '', '', '']

export type CodeHandle = { clear: () => void; focus: () => void }

type Props = { ref?: Ref<CodeHandle>; onComplete: (code: string) => void }

export function CodeField({ ref, onComplete }: Props) {
  const [digits, setDigits] = useState(empty)
  const group = useRef<HTMLFieldSetElement>(null)

  useImperativeHandle(ref, () => {
    const boxes = group.current?.querySelectorAll('input')
    return {
      clear() {
        for (const box of boxes ?? []) box.value = ''
        boxes?.[0]?.focus()
      },
      focus() {
        boxes?.[digits.indexOf('')]?.focus()
      },
    }
  }, [digits])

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
    <fieldset ref={group}>
      <legend>Code</legend>
      {digits.map((digit, index) => (
        <input key={index} aria-label={`Digit ${index + 1}`} size={1}
          value={digit} onChange={(event) => type(index, event)}
          inputMode="numeric" onFocus={(event) => event.target.select()} />
      ))}
    </fieldset>
  )
}
