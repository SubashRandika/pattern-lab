import { cookies } from 'next/headers'

// Stands for a real sign-in, which would also check that the cookie is genuine.
export async function memberId() {
  return (await cookies()).get('member')?.value ?? 'm1'
}
