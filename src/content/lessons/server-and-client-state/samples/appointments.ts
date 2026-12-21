export type Day = 'Monday' | 'Tuesday'
export type Appointment = { id: number; day: Day; time: string; pet: string }

/** A pretend server. The other desk of the practice uses it too. `wait` is how long an answer takes, in milliseconds. */
export const server = {
  wait: 600,
  /** Every request to read a day. */
  asked: [] as Day[],
  book: [
    { id: 1, day: 'Monday', time: '09:00', pet: 'Biscuit' },
    { id: 2, day: 'Monday', time: '09:30', pet: 'Milo' },
    { id: 3, day: 'Monday', time: '10:15', pet: 'Pepper' },
    { id: 4, day: 'Tuesday', time: '09:00', pet: 'Olive' },
    { id: 5, day: 'Tuesday', time: '11:00', pet: 'Ziggy' },
  ] as Appointment[],
}

const answer = () => new Promise((resolve) => setTimeout(resolve, server.wait))

export async function loadDay(day: Day): Promise<Appointment[]> {
  server.asked.push(day)
  const found = server.book.filter((appointment) => appointment.day === day)
  await answer()
  return found
}

export async function cancelAppointment(id: number) {
  await answer()
  server.book = server.book.filter((appointment) => appointment.id !== id)
}

/** Somebody at the other desk books an appointment. Nobody tells this page. */
export function otherDeskBooks(day: Day, time: string, pet: string) {
  server.book = [...server.book, { id: Math.max(...server.book.map((a) => a.id)) + 1, day, time, pet }]
}
