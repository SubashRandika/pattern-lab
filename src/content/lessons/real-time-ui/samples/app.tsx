import { useState } from 'react'
import { kitchen } from './kitchen'
import { KitchenPage } from './kitchen-page'

export function App() {
  const [wifi, setWifi] = useState(true)

  function switchWifi() {
    kitchen.setWifi(!wifi)
    setWifi(!wifi)
  }

  return (
    <>
      <KitchenPage />
      <hr />
      <h2>The world outside</h2>
      <button onClick={() => kitchen.order()}>A guest orders</button>
      <button onClick={() => kitchen.order(2)}>An order comes twice</button>
      <button onClick={switchWifi}>
        {wifi ? 'Cut the Wi-Fi' : 'Bring the Wi-Fi back'}
      </button>
    </>
  )
}
