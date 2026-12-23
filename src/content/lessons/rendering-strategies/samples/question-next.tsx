import { getTimetable } from './company'

export default async function NextSailingPage() {
  const sailings = await getTimetable()
  const now = new Date().toLocaleTimeString('en-GB', { timeZone: 'Europe/Oslo' })
  const next = sailings.find((sailing) => sailing.leaves > now)

  return <p>{next ? `Next sailing: ${next.leaves}` : 'No more sailings today'}</p>
}
