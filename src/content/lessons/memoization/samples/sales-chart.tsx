/** Stands for a chart that takes a while to draw. */
export function SalesChart({ sales }: { sales: number[] }) {
  const highest = Math.max(...sales)
  return (
    <svg viewBox={`0 0 ${sales.length * 10} 100`} role="img" aria-label="Sales per month">
      {sales.map((value, month) => {
        const height = (value / highest) * 100
        return <rect key={month} x={month * 10 + 1} y={100 - height} width={8} height={height} />
      })}
    </svg>
  )
}
