// data/staff.ts
const sessions = new Map([['k7-3f', { name: 'Ada' }]])

export async function findStaff(session?: string) {
  return session ? sessions.get(session) : undefined
}
