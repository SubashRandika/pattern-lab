/** How long people waited for the page to answer, in milliseconds. */
export function summary(waits: number[]) {
  const average = waits.reduce((sum, ms) => sum + ms, 0) / waits.length
  return `On average ${Math.round(average)} ms`
}
