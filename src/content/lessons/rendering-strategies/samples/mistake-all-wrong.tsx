import { getAllSailingIds, getSailing } from './archive'

type Props = { params: Promise<{ id: string }> }

export async function generateStaticParams() {
  const ids = await getAllSailingIds() // 40,000 sailings since 1998
  return ids.map((id) => ({ id }))
}

export default async function SailingPage({ params }: Props) {
  const { id } = await params
  return <h1>{await getSailing(id)}</h1>
}
