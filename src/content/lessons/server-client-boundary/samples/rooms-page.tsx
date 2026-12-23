import { FloorFilter } from './floor-filter'
import { getRooms } from './rooms'

export default async function RoomsPage() {
  const rooms = await getRooms()
  const items = rooms.map(({ id, floor, beds, text }) => ({
    id,
    floor,
    card: (
      <article>
        <h2>Room {id}</h2>
        <p>{beds} beds. {text}.</p>
      </article>
    ),
  }))

  return (
    <main>
      <h1>Rooms</h1>
      <FloorFilter items={items} />
    </main>
  )
}
