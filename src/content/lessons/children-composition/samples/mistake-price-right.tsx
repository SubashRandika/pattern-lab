export function Price({ amount, unit }: { amount: number; unit?: string }) {
  return <b>€{amount.toFixed(2)}{unit && ` ${unit}`}</b>
}

export const prices = <><Price amount={12.5} /> <Price amount={12.5} unit="each" /></>
