import 'server-only'
import { findGuests } from './guests'

export async function getArrivals() {
  const guests = await findGuests()
  const today = guests.filter(({ arrives }) => arrives.getMonth() === 6)

  return today.map((guest) => ({
    ...guest,
    label: `${guest.name}, room ${guest.room}`,
  }))
}
