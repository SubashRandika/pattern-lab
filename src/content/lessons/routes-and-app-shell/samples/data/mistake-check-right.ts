// data/hall.ts
import { requireStaff } from './session'

export async function getMembers() {
  await requireStaff()
  return [{ id: 1, name: 'Ines' }, { id: 2, name: 'Tomas' }]
}
