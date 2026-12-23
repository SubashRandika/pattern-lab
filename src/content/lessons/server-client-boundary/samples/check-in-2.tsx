import { ArrivalList } from './arrival-list'
import { findGuests } from './guests'

export default async function CheckInPage() {
  const guests = await findGuests()

  return <ArrivalList arrivals={guests} />
}
