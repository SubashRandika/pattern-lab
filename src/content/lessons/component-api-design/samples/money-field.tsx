import { useId, useState, type ComponentProps } from 'react'

/** Everything that an `<input>` takes, without the props that this field looks after itself. */
type InputProps = Omit<ComponentProps<'input'>, 'id' | 'type' | 'value' | 'defaultValue' | 'onChange'>

type MoneyFieldProps = InputProps & {
  label: string
  /** `null` while there is no amount. */
  value: number | null
  onValueChange: (value: number | null) => void
  /** A code such as “GBP”. */
  currency?: string | undefined
  /** What is wrong, in a sentence. The field is marked while there is one. */
  error?: string | undefined
}

const write = (value: number | null) => value?.toLocaleString('en') ?? ''
const read = (text: string) => {
  const amount = Number(text.replaceAll(',', ''))
  return text.trim() === '' || Number.isNaN(amount) ? null : amount
}

export function MoneyField({ label, value, onValueChange, currency = 'EUR', error, onBlur, ...rest }: MoneyFieldProps) {
  const id = useId()
  const [draft, setDraft] = useState<string | null>(null)
  return (
    <div className="money">
      <label htmlFor={id}>{label}, {currency}</label>
      <input
        {...rest} id={id} inputMode="decimal" {...(error && { 'aria-invalid': true, 'aria-describedby': `${id}-error` })}
        value={draft ?? write(value)}
        onChange={(event) => { setDraft(event.target.value); onValueChange(read(event.target.value)) }}
        onBlur={(event) => { setDraft(null); onBlur?.(event) }}
      />
      {error && <p id={`${id}-error`}>{error}</p>}
    </div>
  )
}
