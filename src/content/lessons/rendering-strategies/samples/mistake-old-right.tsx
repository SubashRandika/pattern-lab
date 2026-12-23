import { connection } from 'next/server'
import { getBoarding } from './company'

export default async function BoardingPage() {
  await connection()
  return <p>{await getBoarding()}</p>
}
