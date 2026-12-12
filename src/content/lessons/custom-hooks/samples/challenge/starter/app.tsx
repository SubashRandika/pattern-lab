import { useEffect, useState } from 'react'

function StatusBar() {
  const [online, setOnline] = useState(true)
  useEffect(() => {
    window.addEventListener('online', () => setOnline(true))
    window.addEventListener('offline', () => setOnline(false))
  })
  return <p>{online ? 'You are online' : 'You are offline'}</p>
}

function SaveButton() {
  const [online, setOnline] = useState(true)
  useEffect(() => {
    window.addEventListener('offline', () => setOnline(false))
  }, [])
  return <button disabled={!online}>{online ? 'Save' : 'Waiting for a connection'}</button>
}

export function App() {
  return (
    <>
      <StatusBar />
      <SaveButton />
      <button onClick={() => window.dispatchEvent(new Event('offline'))}>Pretend to lose the connection</button>
      <button onClick={() => window.dispatchEvent(new Event('online'))}>Pretend to get it back</button>
    </>
  )
}
