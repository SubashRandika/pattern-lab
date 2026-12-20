import { useState } from 'react'
import { objects } from './museum-data'
import { Grid, ObjectPage } from './parts'

export function Collection() {
  const [openId, setOpenId] = useState<number | null>(null)
  const [leaving, setLeaving] = useState(false)
  const object = objects.find((o) => o.id === openId)

  // Fade out what is on screen, and change the page when the fade has ended.
  function go(id: number | null) {
    setLeaving(true)
    setTimeout(() => {
      setOpenId(id)
      setLeaving(false)
    }, 250)
  }

  return (
    <div style={{ opacity: leaving ? 0 : 1, transition: 'opacity 250ms' }}>
      {object ? <ObjectPage object={object} onBack={() => go(null)} /> : <Grid onOpen={go} />}
    </div>
  )
}
