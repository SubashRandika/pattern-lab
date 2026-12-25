type Props = { amount: number; currency: string }

export function PriceTag({ amount, currency }: Props) {
  return <span>{currency}{amount}</span>
}

PriceTag.defaultProps = { currency: '€' }
