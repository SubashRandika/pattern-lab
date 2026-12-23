import { cookies } from 'next/headers'
import { getTimetable } from './company'
import { SailingList } from './sailing-list'

export default async function TimetablePage() {
  const sailings = await getTimetable()
  const large = (await cookies()).has('large-text')

  return (
    <main className={large ? 'text-xl' : undefined}>
      <h1>Timetable</h1>
      <SailingList sailings={sailings} />
    </main>
  )
}
