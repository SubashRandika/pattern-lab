import { addTransitionType, startTransition, useState, ViewTransition } from 'react'
import { neighbour, objects } from './museum-data'
import { Grid, ObjectPage } from './pages'
import { css, type Direction, enterFrom, exitTo } from './slides'

export function Collection() {
  const [openId, setOpenId] = useState<number | null>(null)
  const object = objects.find((o) => o.id === openId)

  function go(id: number | null, direction?: Direction) {
    startTransition(() => {
      if (direction) addTransitionType(direction)
      setOpenId(id)
    })
  }

  return (
    <main>
      <style>{css}</style>
      {object ? (
        <ViewTransition key={object.id} enter={enterFrom} exit={exitTo}>
          <ObjectPage
            object={object}
            onBack={() => go(null)}
            onMove={(step) => go(neighbour(object.id, step), step === 1 ? 'next' : 'previous')}
          />
        </ViewTransition>
      ) : (
        <Grid onOpen={(id) => go(id)} />
      )}
    </main>
  )
}
