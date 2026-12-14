/** Runs a function and logs how long it took, in milliseconds. */
export function timed<T>(label: string, work: () => T): T {
  const start = performance.now()
  const result = work()
  console.log(`${label}: ${(performance.now() - start).toFixed(1)} ms`)
  return result
}
