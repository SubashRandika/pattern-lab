import type { Booking } from './booking'

export function Ticket({ booking }: { booking: Booking }) {
  const { lane, players } = booking
  return (
    <p>
      Lane {lane}, {players === 1 ? '1 player' : `${players} players`}
      {players > 4 && ', please come 10 minutes early'}
    </p>
  )
}
