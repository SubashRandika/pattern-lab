/** Turns a YYYY-MM-DD day into words, using the learner's own calendar. */
export function describeDay(day: string, now = new Date()): string {
  const [year = 0, month = 1, date = 1] = day.split('-').map(Number)
  const then = new Date(year, month - 1, date)
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const daysAgo = Math.round((today.getTime() - then.getTime()) / 86_400_000)
  if (daysAgo === 0) return 'Today'
  if (daysAgo === 1) return 'Yesterday'
  return then.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
}
