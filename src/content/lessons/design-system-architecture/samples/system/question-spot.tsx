// system/fee-line.tsx
import type { ReactNode } from 'react'
import { passportFee } from '../offices/passports/fees'

type Props = { name: ReactNode; amount?: number }

export function FeeLine({ name, amount = passportFee }: Props) {
  return <li>{name}: €{amount.toFixed(2)}</li>
}
