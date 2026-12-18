/** Stands in for a library that sends error reports: it notes each start. */
export const starts: string[] = []

export function startReports(page: string) {
  starts.push(page)
}
