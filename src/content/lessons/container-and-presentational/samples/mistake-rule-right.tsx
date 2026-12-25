// opening-hours.tsx
type Hours = { from: string; to: string }

export function OpeningHours({ from, to }: Hours) {
  return <p>Open from {from} to {to}</p>
}
