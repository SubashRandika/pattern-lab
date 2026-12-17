type AmountProps = { value: number; noCurrency?: boolean; disableRounding?: boolean }

export function Amount({ value, noCurrency = false, disableRounding = false }: AmountProps) {
  const text = disableRounding ? value.toFixed(2) : String(Math.round(value))
  return <span>{noCurrency ? text : `€${text}`}</span>
}

export const Total = () => <Amount value={119.6} noCurrency={false} disableRounding={!false} />
