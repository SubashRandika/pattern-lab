import { useState } from 'react'
import { createBus, useListen } from './news'

const trainStops = createBus<string>()

function Speaker() {
  const [language, setLanguage] = useState('English')
  useListen(trainStops, (train) => {
    const text = language === 'English' ? 'is here' : 'ist da'
    console.log(`Speaker: ${train} ${text}`)
  })
  return <button onClick={() => setLanguage('German')}>{language}</button>
}

function Doors() {
  useListen(trainStops, (train) => console.log(`Doors: open for ${train}`))
  return <p>The doors are working.</p>
}

export function App() {
  const [doors, setDoors] = useState(true)

  return (
    <>
      <h1>Station</h1>
      <Speaker />
      {doors && <Doors />}
      <button onClick={() => setDoors(!doors)}>
        {doors ? 'Take the doors out' : 'Put the doors in'}
      </button>
      <button onClick={() => trainStops.tell('IC 7')}>IC 7 stops</button>
    </>
  )
}
