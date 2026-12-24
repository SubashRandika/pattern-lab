// features/bookings/next-booking.tsx
const next: Record<number, string> = { 1: '14:00', 2: '16:30' }

export function NextBooking({ boatId }: { boatId: number }) {
  return <p>Next booking: {next[boatId] ?? 'none'}</p>
}
