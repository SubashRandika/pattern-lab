import { getTimetable } from './company'
import { SailingList } from './sailing-list'

// app/timetable/page.tsx
export default async function TimetablePage() {
  const sailings = await getTimetable()

  return (
    <main>
      <h1>Timetable</h1>
      <SailingList sailings={sailings} />
    </main>
  )
}
