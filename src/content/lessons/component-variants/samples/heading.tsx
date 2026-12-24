import type { ReactNode } from 'react'

const sizes = { big: 'heading-big', small: 'heading-small' }

type Props = { level: 1 | 2 | 3; size?: keyof typeof sizes; children: ReactNode }

export function Heading({ level, size = 'big', children }: Props) {
  const Tag = `h${level}` as const
  return <Tag className={sizes[size]}>{children}</Tag>
}
