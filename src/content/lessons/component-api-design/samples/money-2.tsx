import type { ChangeEvent } from 'react'

type MoneyFieldProps = { txt?: string; val: string; setVal: (event: ChangeEvent<HTMLInputElement>) => void; cur?: string }

/** Version 2 writes 1,200 instead of 1200. Only the inside has changed. */
export function MoneyField({ txt, val, setVal, cur = 'EUR' }: MoneyFieldProps) {
  const digits = val.replace(/\D/g, '')
  return (
    <div className="money">
      <label>{txt} <input inputMode="numeric" value={digits && Number(digits).toLocaleString('en')} onChange={setVal} /></label> {cur}
    </div>
  )
}
