import type { ReactNode } from 'react'

type IconProps = { size?: number; color?: string }
const Star = ({ size = 16, color }: IconProps) => <svg aria-hidden width={size} height={size} fill={color}><circle cx="8" cy="8" r="8" /></svg>

function Row({ title, start }: { title: string; start: ReactNode }) {
  return <li>{start} {title}</li>
}

export function Favourite() {
  return <Row title="Dune" start={<Star size={24} color="gold" />} />
}
