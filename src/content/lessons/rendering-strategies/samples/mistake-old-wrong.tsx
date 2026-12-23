import { getBoarding } from './company'

export const revalidate = 60

export default async function BoardingPage() {
  return <p>{await getBoarding()}</p>
}
