import type { ComponentType } from 'react'

type IconProps = { size?: number; color?: string }
const Star = ({ size = 16, color }: IconProps) => <svg aria-hidden width={size} height={size} fill={color}><circle cx="8" cy="8" r="8" /></svg>

function Row({ title, Icon, iconProps }: { title: string; Icon: ComponentType<IconProps>; iconProps?: IconProps }) {
  return <li><Icon size={16} {...iconProps} /> {title}</li>
}

export function Favourite() {
  return <Row title="Dune" Icon={Star} iconProps={{ size: 24, color: 'gold' }} />
}
