import { guests, isChild } from './guest'

export function TicketDesk() {
  return guests.map((guest) => (
    <p key={guest.id}>{guest.name}: €{isChild(guest) ? 24 : 48}</p>
  ))
}
