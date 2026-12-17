import { createElement, type ComponentProps, type ElementType } from 'react'

type Own = { tone?: 'plain' | 'strong' }
type PillProps<T extends ElementType> = Own & { as?: T } & Omit<ComponentProps<T>, keyof Own | 'as'>

export function Pill<T extends ElementType = 'span'>({ as, tone = 'plain', className = '', ...rest }: PillProps<T>) {
  const chosen: ElementType = as ?? 'span'
  const Tag = (props: object) => createElement(chosen, props)
  return (
    <Tag
      type={chosen === 'button' ? 'button' : undefined}
      {...rest}
      className={`pill ${tone} ${className}`}
    />
  )
}
