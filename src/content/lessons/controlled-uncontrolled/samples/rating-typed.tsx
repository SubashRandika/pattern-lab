import { useState } from 'react'

type Controlled = { value: number; onChange: (value: number) => void; defaultValue?: never }
type Uncontrolled = { value?: never; onChange?: (value: number) => void; defaultValue?: number }

export function Rating({ value, defaultValue = 0, onChange }: Controlled | Uncontrolled) {
  const [own, setOwn] = useState(defaultValue)
  const shown = value === undefined ? own : value
  const choose = (n: number) => {
    if (value === undefined) setOwn(n)
    onChange?.(n)
  }
  return [1, 2, 3].map((n) => <button key={n} aria-pressed={n === shown} onClick={() => choose(n)}>{n}</button>)
}

export const simple = <Rating defaultValue={2} />
// @ts-expect-error A value without onChange could never change.
export const frozen = <Rating value={2} />
