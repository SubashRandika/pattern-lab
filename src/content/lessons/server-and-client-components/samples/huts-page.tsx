import { getHuts } from './huts'
import { Height, UnitsProvider } from './units'

export default async function HutsPage() {
  const huts = await getHuts()

  return (
    <main>
      <h1>All huts</h1>
      <UnitsProvider>
        <ul>
          {huts.map((hut) => (
            <li key={hut.id}>
              {hut.name}, {hut.beds} beds, <Height metres={hut.metres} />
            </li>
          ))}
        </ul>
      </UnitsProvider>
    </main>
  )
}
