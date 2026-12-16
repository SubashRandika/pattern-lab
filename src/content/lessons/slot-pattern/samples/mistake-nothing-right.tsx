import { Row } from './row-optional'

const Fine = ({ amount }: { amount: number }) => <strong>€{amount}</strong>

export function Member({ name, fine }: { name: string; fine: number }) {
  return <Row title={name} end={fine > 0 && <Fine amount={fine} />} />
}
