import { ArrivalList } from './arrival-list' // a Client Component
import { findGuests } from './guests'

// In a file of its own, with import 'server-only' at the top
async function getArrivals() {
  const guests = await findGuests()
  return guests.map(({ id, name, room, arrives }) => {
    return { id, name, room, arrives }
  })
}

export default async function CheckInPage() {
  // Everything in this prop can be read by the visitor
  return <ArrivalList arrivals={await getArrivals()} />
}
