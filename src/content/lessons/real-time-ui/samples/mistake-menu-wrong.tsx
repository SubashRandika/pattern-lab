import { useEffect, useState } from 'react'

export function SoupOfTheDay({ url }: { url: string }) {
  const [soup, setSoup] = useState('')

  useEffect(() => {
    let socket: WebSocket
    let timer = 0

    function connect() {
      socket = new WebSocket(url)
      socket.onmessage = (event) => setSoup(event.data)
      socket.onclose = () => {
        timer = window.setTimeout(connect, 5_000)
      }
    }
    connect()

    return () => {
      socket.onclose = null
      socket.close()
      clearTimeout(timer)
    }
  }, [url])

  return <p>Soup of the day: {soup}</p>
}
