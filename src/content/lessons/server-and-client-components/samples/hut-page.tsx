import { Fold } from './fold'
import { getHut } from './huts'
import { RouteNotes } from './route-notes'

export default async function HutPage() {
  const hut = await getHut('stone')

  return (
    <main>
      <h1>{hut.name}</h1>
      <p>{hut.beds} beds</p>
      <Fold title="The way up">
        <RouteNotes text={hut.route} />
      </Fold>
    </main>
  )
}
