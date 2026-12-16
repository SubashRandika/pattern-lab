import { Row } from './row-optional'

const Fine = ({ amount }: { amount: number }) => (amount === 0 ? null : <strong>€{amount}</strong>)

export function Member({ name, fine }: { name: string; fine: number }) {
  return <Row title={name} end={<Fine amount={fine} />} />
}
