import type { Guest } from './guests'
import { ShowWhen } from './show-when'

export function GuestCard({ guest, staff }: { guest: Guest; staff: boolean }) {
  return (
    <article>
      <h2>{guest.name}</h2>
      <ShowWhen when={staff}>
        <p>Passport {guest.passport}</p>
      </ShowWhen>
    </article>
  )
}
