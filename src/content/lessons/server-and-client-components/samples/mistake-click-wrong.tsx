import { getHut } from './huts'

export default async function PackingPage() {
  const hut = await getHut('stone')
  return (
    <main>
      <h1>What to bring to {hut.name}</h1>
      <button onClick={() => window.print()}>Print this list</button>
    </main>
  )
}
