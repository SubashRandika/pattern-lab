import { useState } from 'react'
import { RoomMenu } from './room-menu'
import { today, type Room, type Status } from './rooms'
import { ShiftContext } from './shift'

type RoomRowProps = { room: Room; onOpen: () => void; onChoose: (status: Status, by: string) => void }

function RoomRow({ room, onOpen, onChoose }: RoomRowProps) {
  return (
    <li onClick={onOpen}>
      <button>Room {room.number}</button> {room.status} <RoomMenu room={room.number} onChoose={onChoose} />
    </li>
  )
}

export function HousekeepingScreen() {
  const [rooms, setRooms] = useState(today)
  const [news, setNews] = useState('')

  function choose(number: string, status: Status, by: string) {
    setRooms(rooms.map((room) => (room.number === number ? { ...room, status } : room)))
    setNews(`Room ${number}: ${status.toLowerCase()}, by ${by}`)
  }

  return (
    <ShiftContext value="Ana">
      <section aria-label="Today’s rooms" style={{ height: 160, overflowY: 'auto', border: '1px solid' }}>
        <ul>
          {rooms.filter((room) => room.status !== 'Blocked').map((room) => (
            <RoomRow key={room.number} room={room} onOpen={() => setNews(`Room ${room.number} is open`)} onChoose={(status, by) => choose(room.number, status, by)} />
          ))}
        </ul>
      </section>
      <p role="status">{news}</p>
    </ShiftContext>
  )
}
