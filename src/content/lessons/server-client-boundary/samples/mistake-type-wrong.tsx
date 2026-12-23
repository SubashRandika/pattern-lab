import { ArrivalList } from './arrival-list'
import type { Arrival } from './arrivals'
import { findGuests } from './guests'

export default async function CheckInPage() {
  const arrivals: Arrival[] = await findGuests()
  return <ArrivalList arrivals={arrivals} />
}
