import type { ComponentProps } from 'react'
import { MoneyField as Field } from './money-field'

type MoneyFieldProps = ComponentProps<typeof Field> & {
  /** @deprecated Use `currency`. Version 4 will no longer know `cur`. */
  cur?: string
}

/** Version 3. Pages that were written for version 2 keep working. */
export function MoneyField({ cur, currency = cur, ...rest }: MoneyFieldProps) {
  return <Field {...rest} currency={currency} />
}
