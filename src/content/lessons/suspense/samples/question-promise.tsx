import { Suspense, use } from 'react'

const fetchForecast = (place: string) => new Promise<string>((resolve) => setTimeout(() => resolve(`Dry in ${place}`), 500))
function Days({ place }: { place: string }) {
  const forecast = use(fetchForecast(place))
  return <p>{forecast}</p>
}

export function Forecast({ place }: { place: string }) {
  return (
    <Suspense fallback={<p role="status">Loading the forecast…</p>}>
      <Days place={place} />
    </Suspense>
  )
}
