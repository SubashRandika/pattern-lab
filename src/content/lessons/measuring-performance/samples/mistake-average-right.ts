/** How long people waited for the page to answer, in milliseconds. */
export function summary(waits: number[]) {
  const sorted = [...waits].sort((a, b) => a - b)
  const typical = sorted[Math.floor(sorted.length / 2)] ?? 0
  const slow = waits.filter((ms) => ms > 200).length
  return `Usually ${Math.round(typical)} ms, slowest ${Math.round(sorted.at(-1) ?? 0)} ms, ${slow} of ${waits.length} over 200 ms`
}
