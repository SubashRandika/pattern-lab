import { ArrivalList } from './arrival-list'
import { getArrivals } from './arrivals'

export default async function CheckInPage() {
  const arrivals = await getArrivals()

  return (
    <main>
      <h1>Arriving today</h1>
      <ArrivalList arrivals={arrivals} />
    </main>
  )
}
