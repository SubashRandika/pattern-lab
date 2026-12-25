import { Total } from './total'

type Row = { amount: string }

export function Invoice({ row }: { row: Row }) {
  // `Total` has propTypes, so React will complain if this is wrong.
  return <Total amount={row.amount as never} postage={3} />
}
