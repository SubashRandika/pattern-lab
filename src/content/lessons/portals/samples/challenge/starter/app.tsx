import { useState } from 'react'
import { RoomMenu, ShiftContext, type Status } from './room-menu'

const today = ['101', '102', '103', '104', '105', '106', '107', '108', '109', '110', '111', '112']

export function App() {
  const [statuses, setStatuses] = useState<Record<string, Status>>({})
  const [news, setNews] = useState('')

  function choose(room: string, status: Status, by: string) {
    setStatuses({ ...statuses, [room]: status })
    setNews(`Room ${room}: ${status.toLowerCase()}, by ${by}`)
  }

  return (
    <ShiftContext value="Ana">
      <section aria-label="Today’s rooms" style={{ height: 160, overflowY: 'auto', border: '1px solid' }}>
        <ul>
          {today.filter((room) => statuses[room] !== 'Blocked').map((room) => (
            <li key={room} onClick={() => setNews(`Room ${room} is open`)}>
              <button>Room {room}</button> {statuses[room] ?? 'To clean'}{' '}
              <RoomMenu room={room} onChoose={(status, by) => choose(room, status, by)} />
            </li>
          ))}
        </ul>
      </section>
      <p role="status">{news}</p>
    </ShiftContext>
  )
}
