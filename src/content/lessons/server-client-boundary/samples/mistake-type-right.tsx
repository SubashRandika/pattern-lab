import { ArrivalList } from './arrival-list'
import type { Arrival } from './arrivals'
import { findGuests } from './guests'

export default async function CheckInPage() {
  const guests = await findGuests()
  const arrivals: Arrival[] = guests.map(({ id, name, room, arrives }) => {
    return { id, name, room, arrives }
  })
  return <ArrivalList arrivals={arrivals} />
}
