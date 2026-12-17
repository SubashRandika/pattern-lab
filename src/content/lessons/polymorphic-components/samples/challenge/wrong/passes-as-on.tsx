import type { ComponentProps, ElementType } from 'react'

type Own = { tone?: 'plain' | 'strong' }
type PillProps<T extends ElementType> = Own & { as?: T } & Omit<ComponentProps<T>, keyof Own | 'as'>

export function Pill<T extends ElementType = 'span'>({ as, tone = 'plain', className = '', ...rest }: PillProps<T>) {
  const Tag: ElementType = as ?? 'span'
  return (
    <Tag
      type={Tag === 'button' ? 'button' : undefined}
      as={as}
      {...rest}
      className={`pill ${tone} ${className}`}
    />
  )
}
