import { Total } from './total'

type Row = { amount: string }

export function Invoice({ row }: { row: Row }) {
  const amount = Number(row.amount)
  if (Number.isNaN(amount)) return <p>Please ask us for the price.</p>
  return <Total amount={amount} postage={3} />
}
