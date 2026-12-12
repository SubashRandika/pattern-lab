export function SlowChart({ year = 2026 }: { year?: number }) {
  const until = performance.now() + 20
  while (performance.now() < until) { /* A lot of work, 20 milliseconds each time. */ }
  return <p>Chart for {year}</p>
}
