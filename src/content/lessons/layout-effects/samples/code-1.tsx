import type { Tank } from './tanks'

export function TankLabel({ tank }: { tank: Tank }) {
  const place = { left: `calc(${tank.x}% + 20px)` }
  return (
    <p className="label" style={{ top: tank.y, ...place }}>
      {tank.text}
    </p>
  )
}
