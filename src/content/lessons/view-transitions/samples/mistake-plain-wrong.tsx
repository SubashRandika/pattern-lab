import { useState, ViewTransition } from 'react'
import { objects } from './museum-data'
import { Grid, ObjectPage } from './parts'

export function Collection() {
  const [openId, setOpenId] = useState<number | null>(null)
  const object = objects.find((o) => o.id === openId)

  return (
    <ViewTransition>
      {object ? <ObjectPage object={object} onBack={() => setOpenId(null)} /> : <Grid onOpen={setOpenId} />}
    </ViewTransition>
  )
}
