// src/stock-chart.tsx
const days = 'Mon Tue Wed Thu Fri Sat'.split(' ')

export function StockChart({ stock }: { stock: number[] }) {
  return (
    <ul>
      {days.map((day, i) => <li key={day}>{`${day}: ${stock[i] ?? 0}`}</li>)}
    </ul>
  )
}
