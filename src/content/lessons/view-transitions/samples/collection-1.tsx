import { useState } from 'react'
import { objects } from './museum-data'
import { Grid, ObjectPage } from './parts'

export function Collection() {
  const [openId, setOpenId] = useState<number | null>(null)
  const object = objects.find((o) => o.id === openId)

  // The grid is replaced by the object's page in one frame.
  if (object) return <ObjectPage object={object} onBack={() => setOpenId(null)} />
  return <Grid onOpen={setOpenId} />
}
