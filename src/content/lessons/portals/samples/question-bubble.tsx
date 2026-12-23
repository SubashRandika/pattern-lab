import { createPortal } from 'react-dom'

export function RoomRow() {
  return (
    <li onClick={() => console.log('row')}>
      Room 104
      {createPortal(<button onClick={() => console.log('button')}>Report a fault</button>, document.body)}
    </li>
  )
}
