// Stands for the food bank's database. Every question takes a moment.
const moment = () => new Promise((resolve) => setTimeout(resolve, 30))

const shifts = [
  { id: 's1', title: 'Monday, 9:00', places: 3, taken: ['ada'] },
  { id: 's2', title: 'Tuesday, 14:00', places: 2, taken: ['ben'] },
]
const notes = new Map<string, string>()
const orders: { volunteer: string; size: string; price: number }[] = []
const find = (id: string) => shifts.find((shift) => shift.id === id)

export const db = {
  async shifts() {
    await moment()
    return shifts.map(({ id, title, places, taken }) => ({ id, title, free: places - taken.length }))
  },
  async shiftsOf(volunteer: string) {
    await moment()
    return shifts.filter((shift) => shift.taken.includes(volunteer)).map(({ id, title }) => ({ id, title }))
  },
  /** Looks and writes in one step, so nobody can come in between. Says whether the volunteer has the shift. */
  async take(id: string, volunteer: string) {
    await moment()
    const shift = find(id)
    if (!shift) return false
    if (shift.taken.includes(volunteer)) return true
    if (shift.taken.length >= shift.places) return false
    shift.taken.push(volunteer)
    return true
  },
  /** Writes without looking. */
  async add(id: string, volunteer: string) {
    await moment()
    find(id)?.taken.push(volunteer)
  },
  async cancel(id: string, volunteer: string) {
    await moment()
    const shift = find(id)
    if (shift) shift.taken = shift.taken.filter((name) => name !== volunteer)
  },
  async close(id: string) {
    await moment()
    const shift = find(id)
    if (shift) shift.places = shift.taken.length
  },
  async note(volunteer: string) {
    await moment()
    return notes.get(volunteer)
  },
  async saveNote(volunteer: string, note: string) {
    await moment()
    notes.set(volunteer, note)
  },
  async orders() {
    await moment()
    return orders
  },
  async order(order: { volunteer: string; size: string; price: number }) {
    await moment()
    orders.push(order)
  },
}
