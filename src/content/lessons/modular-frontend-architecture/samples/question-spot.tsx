import { isTallEnough, type Rider } from './modules/rides/rider'
import { isChild, type Guest } from './modules/tickets/guest'

export function Seat({ rider, guest }: { rider: Rider; guest: Guest }) {
  if (!isTallEnough(rider)) return <p>Please choose another ride</p>
  const cushion = isChild(guest)
  return <p>{guest.name}: {cushion ? 'take a cushion' : 'have a seat'}</p>
}
