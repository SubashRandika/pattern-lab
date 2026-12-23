import { getTimetable } from './company'
import { SailingList } from './sailing-list'

type Props = { searchParams: Promise<{ to?: string }> }

export default async function TimetablePage({ searchParams }: Props) {
  const { to } = await searchParams
  const all = await getTimetable()
  const sailings = all.filter((sailing) => !to || sailing.to === to)
  return <SailingList sailings={sailings} />
}
