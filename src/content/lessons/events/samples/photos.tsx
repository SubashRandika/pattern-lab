import { useState } from 'react'

const photos = ['Sunset', 'Harbour']

export function Photos() {
  const [chosen, setChosen] = useState('none')
  const clear = () => setChosen('none')

  return (
    <>
      {photos.map((photo) => <button key={photo} onClick={() => setChosen(photo)}>{photo}</button>)}
      <button onClick={clear}>Clear</button>
      <p>Chosen: {chosen}</p>
    </>
  )
}
