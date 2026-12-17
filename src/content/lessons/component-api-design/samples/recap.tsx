import { useId, type ComponentProps } from 'react'

type MoneyFieldProps = Omit<ComponentProps<'input'>, 'id' | 'type' | 'value' | 'onChange'> & {
  label: string
  value: number
  onValueChange: (value: number) => void
}

export function MoneyField({ label, value, onValueChange, ...rest }: MoneyFieldProps) {
  const id = useId()
  return (
    <p>
      <label htmlFor={id}>{label}</label>
      <input {...rest} id={id} type="number" value={value} onChange={(event) => onValueChange(event.target.valueAsNumber)} />
    </p>
  )
}

export const App = () => <MoneyField label="Hotel" value={120} onValueChange={(value) => console.log(value)} name="hotel" required />
