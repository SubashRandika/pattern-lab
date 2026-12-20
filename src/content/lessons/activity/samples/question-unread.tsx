import { useEffect, useState } from 'react'
import { connect, type Thread } from './desk-data'

export function Conversation({ thread, onTyped }: { thread: Thread; onTyped: () => void }) {
  const [typing, setTyping] = useState(false)

  useEffect(() => connect(thread.id, (now) => {
    setTyping(now)
    if (now) onTyped()
  }), [thread.id, onTyped])

  return <p role="status">{typing ? `${thread.customer} is typing…` : ''}</p>
}
