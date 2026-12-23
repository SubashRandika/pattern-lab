import type { Guest } from './guests'

export function GuestCard({ guest, staff }: { guest: Guest; staff: boolean }) {
  return (
    <article>
      <h2>{guest.name}</h2>
      {staff && <p>Passport {guest.passport}</p>}
    </article>
  )
}
