import { startTransition, useState } from 'react'
import { objects } from './museum-data'
import { Grid, ObjectPage } from './pages'

export function Collection() {
  const [openId, setOpenId] = useState<number | null>(null)
  const object = objects.find((o) => o.id === openId)
  const open = (id: number | null) => startTransition(() => setOpenId(id))

  if (object) return <ObjectPage object={object} onBack={() => open(null)} />
  return <Grid onOpen={open} />
}
