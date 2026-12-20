import { useEffect } from 'react'
import { send, type Thread } from './desk-data'

export function Greeting({ thread }: { thread: Thread }) {
  useEffect(() => {
    send(thread.id, 'An agent has joined the conversation.')
  }, [thread.id])

  return <p>You are talking to {thread.customer}.</p>
}
