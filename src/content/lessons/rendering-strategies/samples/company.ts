// Stands for the company's database. Each function would run a query.
export type Sailing = { id: string; to: string; leaves: string }
export type Booking = { id: string; trip: string }

const sailings: Sailing[] = [
  { id: '1', to: 'Gull Island', leaves: '08:15' },
  { id: '2', to: 'Long Sound', leaves: '11:40' },
  { id: '3', to: 'Gull Island', leaves: '17:30' },
]
const bookings: Record<string, Booking[]> = { 'session-7': [{ id: 'b1', trip: 'Gull Island, Friday 08:15' }] }

export async function getTimetable() {
  return sailings
}
export async function getSailing(id: string) {
  return sailings.find((sailing) => sailing.id === id)
}
export async function getNews() {
  return ['The café on board is open again.', 'Bring your bicycle for free in May.']
}
export async function getBoarding() {
  return 'Boarding at pier 2'
}
export async function getBookings(session: string | undefined) {
  return bookings[session ?? ''] ?? []
}
