import { getSnow } from './resort'

export async function SnowReport({ slug }: { slug: string }) {
  const snow = await getSnow(slug)
  return (
    <ul>
      {snow.map(({ place, cm }) => <li key={place}>{place}: {cm} cm</li>)}
    </ul>
  )
}
