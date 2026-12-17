type AmountProps = { value: number; currency?: 'shown' | 'hidden'; round?: boolean }

export function Amount({ value, currency = 'shown', round = false }: AmountProps) {
  const text = round ? String(Math.round(value)) : value.toFixed(2)
  return <span>{currency === 'shown' ? `€${text}` : text}</span>
}

export const Total = () => <Amount value={119.6} />
