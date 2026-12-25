// opening-hours.tsx
type Hours = { from: string; to: string }

function OpeningHours({ from, to }: Hours) {
  return <p>Open from {from} to {to}</p>
}

// opening-hours-container.tsx
export function OpeningHoursContainer({ from, to }: Hours) {
  return <OpeningHours from={from} to={to} />
}
