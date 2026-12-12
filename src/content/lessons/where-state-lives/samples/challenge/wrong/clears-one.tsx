import { useState } from 'react'

type MoneyFieldProps = { label: string; text: string; onChange: (text: string) => void }

function MoneyField({ label, text, onChange }: MoneyFieldProps) {
  return <label>{label} <input inputMode="decimal" value={text} onChange={(event) => onChange(event.target.value)} /></label>
}

/** The text for the other field: empty when there is no number. */
function convert(text: string, factor: number) {
  const amount = Number(text)
  return text.trim() === '' || Number.isNaN(amount) ? '' : (amount * factor).toFixed(2)
}

/** `rate` says how many rupees one euro is worth. */
export function Exchange({ rate }: { rate: number }) {
  const [typed, setTyped] = useState({ text: '', field: 'euro' })
  const euro = typed.field === 'euro' ? typed.text : convert(typed.text, 1 / rate)
  const rupees = typed.field === 'rupees' ? typed.text : convert(typed.text, rate)

  return (
    <>
      <MoneyField label="Euro" text={euro} onChange={(text) => setTyped({ text, field: 'euro' })} />
      <MoneyField label="Rupees" text={rupees} onChange={(text) => setTyped({ text, field: 'rupees' })} />
      <button onClick={() => { if (typed.field === 'euro') setTyped({ text: '', field: 'euro' }) }}>Clear</button>
      <p>One euro is {rate} rupees.</p>
    </>
  )
}
