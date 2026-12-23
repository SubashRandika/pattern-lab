import { findGuests } from './guests'

export default async function CheckInPage() {
  const guests = await findGuests()

  return (
    <ul>
      {guests.map((guest) => (
        <li key={guest.id}>
          {guest.name}, room {guest.room}
        </li>
      ))}
    </ul>
  )
}
