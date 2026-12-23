import { cookies } from 'next/headers'

// Stands for a real sign-in, which would also check that the cookie is genuine.
export async function volunteerId() {
  return (await cookies()).get('volunteer')?.value
}

export async function isCoordinator() {
  return (await volunteerId()) === 'ada'
}
