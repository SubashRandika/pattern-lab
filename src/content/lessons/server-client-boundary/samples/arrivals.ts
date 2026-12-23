import 'server-only'
import { findGuests } from './guests'

export type Arrival = { id: string; name: string; room: string; arrives: Date }

export async function getArrivals(): Promise<Arrival[]> {
  const guests = await findGuests()
  return guests.map(({ id, name, room, arrives }) => {
    return { id, name, room, arrives }
  })
}
