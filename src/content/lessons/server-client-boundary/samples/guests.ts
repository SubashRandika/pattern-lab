// Stands for the hostel's database.
export type Guest = { id: string; name: string; room: string; arrives: Date; passport: string; note: string }

const guests: Guest[] = [
  { id: 'g1', name: 'Ada Moreau', room: '12', arrives: new Date('2026-07-04T16:30:00Z'), passport: 'X4471902', note: 'Paid late in May' },
  { id: 'g2', name: 'Tomás Vidal', room: '7', arrives: new Date('2026-07-04T19:00:00Z'), passport: 'K2083316', note: '' },
]

export async function findGuests() {
  return guests
}
