import type { RidesNeeds } from '.'
import { isTallEnough, riders } from './rider'

export function RideGate({ hasTicket }: RidesNeeds) {
  return riders.map((rider) => {
    const welcome = isTallEnough(rider) && hasTicket(rider.id)
    return <p key={rider.id}>{rider.id}: {welcome ? 'come in' : 'sorry'}</p>
  })
}
