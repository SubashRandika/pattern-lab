import { getLifts } from './resort'

export async function Lifts({ slug }: { slug: string }) {
  const lifts = await getLifts(slug)
  return <ul>{lifts.map((lift) => <li key={lift}>{lift} is open</li>)}</ul>
}
