import { useState } from 'react'
import { collect, cook, counter, setWifi } from './counter'
import { PassScreen } from './pass-screen'

export function App() {
  const [on, setOn] = useState(true)

  return (
    <>
      <h1>Ready to serve</h1>
      <PassScreen counter={counter} />
      <hr />
      <button onClick={cook}>A dish is ready</button>
      <button onClick={collect}>A waiter collects one</button>
      <button
        onClick={() => {
          setWifi(!on)
          setOn(!on)
        }}
      >
        {on ? 'Cut the Wi-Fi' : 'Bring the Wi-Fi back'}
      </button>
    </>
  )
}
