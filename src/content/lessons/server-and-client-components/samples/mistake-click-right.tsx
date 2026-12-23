import { getHut } from './huts'
import { PrintButton } from './print-button'

export default async function PackingPage() {
  const hut = await getHut('stone')
  return (
    <main>
      <h1>What to bring to {hut.name}</h1>
      <PrintButton />
    </main>
  )
}
