import { useEffect, useState } from 'react'

export function ConnectionLine({ url }: { url: string }) {
  const [live, setLive] = useState(false)

  useEffect(() => {
    const socket = new WebSocket(url)
    socket.onopen = () => setLive(true)
    socket.onclose = () => setLive(false)
    return () => socket.close()
  }, [url])

  return <p role="status">{live ? 'Live' : 'No connection'}</p>
}
