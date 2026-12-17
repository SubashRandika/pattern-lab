import type { ChangeEvent } from 'react'

type MoneyFieldProps = { txt?: string; val: number; setVal: (event: ChangeEvent<HTMLInputElement>) => void; cur?: string; isReq?: boolean; err?: boolean }

export function MoneyField({ txt, val, setVal, cur = 'EUR', isReq, err }: MoneyFieldProps) {
  return (
    <div className={err ? 'money red' : 'money'}>
      <label>{txt} <input type="number" required={isReq} value={val} onChange={setVal} /></label> {cur}
    </div>
  )
}
