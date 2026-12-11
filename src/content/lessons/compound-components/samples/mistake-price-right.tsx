export function Price({ amount, currency }: { amount: number; currency: string }) {
  return <span>{amount.toFixed(2)} {currency}</span>
}

export const total = <Price amount={20} currency="USD" />
