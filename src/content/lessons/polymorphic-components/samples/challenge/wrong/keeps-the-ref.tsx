import { useRef, type ComponentProps, type ElementType } from 'react'

type Own = { tone?: 'plain' | 'strong' }
type PillProps<T extends ElementType> = Own & { as?: T } & Omit<ComponentProps<T>, keyof Own | 'as'>

export function Pill<T extends ElementType = 'span'>({ as, tone = 'plain', className = '', ...rest }: PillProps<T>) {
  const Tag: ElementType = as ?? 'span'
  const element = useRef<HTMLElement>(null)
  return (
    <Tag
      type={Tag === 'button' ? 'button' : undefined}
      {...rest}
      ref={element}
      className={`pill ${tone} ${className}`}
    />
  )
}
