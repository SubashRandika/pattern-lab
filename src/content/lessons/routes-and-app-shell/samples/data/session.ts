// data/session.ts
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { findStaff } from './staff'

export async function requireStaff() {
  const session = (await cookies()).get('session')?.value
  const person = await findStaff(session)
  if (!person) redirect('/prices')
  return person
}
