import { useEffect, useState } from 'react'

function Bell({ lastTrain }: { lastTrain: string }) {
  useEffect(() => {
    if (lastTrain) console.log('Ding!')
  }, [lastTrain])
  return <p>Bell</p>
}

export function Railway() {
  const [lastTrain, setLastTrain] = useState('')

  return (
    <>
      <button onClick={() => setLastTrain('IC 7')}>IC 7 passes</button>
      <Bell lastTrain={lastTrain} />
    </>
  )
}
