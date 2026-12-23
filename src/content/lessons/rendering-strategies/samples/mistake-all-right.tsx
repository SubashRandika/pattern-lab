import { getSailing, getSailingIdsOfThisWeek } from './archive'

type Props = { params: Promise<{ id: string }> }

export async function generateStaticParams() {
  const ids = await getSailingIdsOfThisWeek()
  return ids.map((id) => ({ id }))
}

export default async function SailingPage({ params }: Props) {
  const { id } = await params
  return <h1>{await getSailing(id)}</h1>
}
