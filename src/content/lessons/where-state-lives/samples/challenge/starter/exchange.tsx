import { useState } from 'react'

function MoneyField({ label }: { label: string }) {
  const [text, setText] = useState('')
  return <label>{label} <input inputMode="decimal" value={text} onChange={(event) => setText(event.target.value)} /></label>
}

/** `rate` says how many rupees one euro is worth. */
export function Exchange({ rate }: { rate: number }) {
  return (
    <>
      <MoneyField label="Euro" />
      <MoneyField label="Rupees" />
      <button>Clear</button>
      <p>One euro is {rate} rupees.</p>
    </>
  )
}
