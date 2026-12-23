import { useState } from 'react'
import { TankLabel } from './tank-label'
import { tanks, type Tank } from './tanks'

const css = `
  .map { position: relative; height: 160px }
  .map { border: 1px solid; overflow: hidden }
  .map button { position: absolute; margin-left: -14px }
  .label { position: absolute; margin: 0; white-space: nowrap }
`

export function AquariumMap() {
  const [open, setOpen] = useState<Tank | null>(null)
  return (
    <div className="map">
      <style>{css}</style>
      {tanks.map((tank) => (
        <button
          key={tank.id}
          aria-label={`Tank ${tank.id}`}
          onClick={() => setOpen(tank)}
          style={{ top: tank.y, left: `${tank.x}%` }}
        >
          {tank.id}
        </button>
      ))}
      {open && <TankLabel tank={open} />}
    </div>
  )
}
