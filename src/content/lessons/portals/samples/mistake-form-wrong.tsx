import { createPortal } from 'react-dom'

type FaultFormProps = { room: string; bar: Element; onSend: (fault: string) => void }

/** The screen has a bar at its foot, where each form puts its buttons. */
export function FaultForm({ room, bar, onSend }: FaultFormProps) {
  return (
    <form onSubmit={(event) => { event.preventDefault(); onSend(String(new FormData(event.currentTarget).get('fault'))) }}>
      <label>What is wrong in room {room}? <textarea name="fault" /></label>
      {createPortal(<button>Send</button>, bar)}
    </form>
  )
}
