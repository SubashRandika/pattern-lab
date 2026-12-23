import { Suspense } from 'react'
import { getTimetable } from './company'
import { FilteredSailings } from './filtered-sailings'
import { SailingList } from './sailing-list'

export default async function TimetablePage() {
  const sailings = await getTimetable()
  return (
    <Suspense fallback={<SailingList sailings={sailings} />}>
      <FilteredSailings sailings={sailings} />
    </Suspense>
  )
}
