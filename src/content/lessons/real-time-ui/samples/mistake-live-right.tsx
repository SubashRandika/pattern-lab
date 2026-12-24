import { useEffect, useState } from 'react'

export function ConnectionLine({ url }: { url: string }) {
  const [live, setLive] = useState(false)

  useEffect(() => {
    const socket = new WebSocket(url)
    let timer = 0

    // The server says something every 10 seconds, if only “still here”.
    function heard() {
      setLive(true)
      clearTimeout(timer)
      timer = window.setTimeout(() => setLive(false), 25_000)
    }
    socket.onopen = heard
    socket.onmessage = heard
    socket.onclose = () => setLive(false)

    return () => {
      clearTimeout(timer)
      socket.close()
    }
  }, [url])

  return <p role="status">{live ? 'Live' : 'No connection'}</p>
}
