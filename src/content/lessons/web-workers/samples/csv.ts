export type Summary = { rows: number; total: number }

/** Counts the rows of a CSV file that starts with a header, and adds up its column `amount`. */
export function summarize(text: string): Summary {
  const [header = '', ...lines] = text.trim().split('\n')
  const column = header.split(',').indexOf('amount')
  let total = 0
  for (const line of lines) total += Number(line.split(',')[column]) || 0
  return { rows: lines.length, total }
}
