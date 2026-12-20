import { startTransition, useState, ViewTransition } from 'react'
import { objects } from './museum-data'
import { Grid, ObjectPage } from './parts'

export function Collection() {
  const [openId, setOpenId] = useState<number | null>(null)
  const object = objects.find((o) => o.id === openId)
  const open = (id: number | null) => startTransition(() => setOpenId(id))

  return (
    <ViewTransition>
      {object ? <ObjectPage object={object} onBack={() => open(null)} /> : <Grid onOpen={open} />}
    </ViewTransition>
  )
}
