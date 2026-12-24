// features/boats/get-boats.ts
import 'server-only'

export type Boat = { id: number; name: string }

// In a real app, this asks the database.
export async function getBoats(): Promise<Boat[]> {
  return [{ id: 1, name: 'Seal' }, { id: 2, name: 'Heron' }]
}
