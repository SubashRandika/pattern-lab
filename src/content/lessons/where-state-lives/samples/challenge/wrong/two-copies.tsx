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
  const [euro, setEuro] = useState('')
  const [rupees, setRupees] = useState('')

  return (
    <>
      <MoneyField label="Euro" text={euro} onChange={(text) => { setEuro(text); setRupees(convert(text, rate)) }} />
      <MoneyField label="Rupees" text={rupees} onChange={(text) => { setRupees(text); setEuro(convert(text, 1 / rate)) }} />
      <button onClick={() => { setEuro(''); setRupees('') }}>Clear</button>
      <p>One euro is {rate} rupees.</p>
    </>
  )
}
