import type { ComponentProps } from 'react'

type CardProps = ComponentProps<'div'> & { as?: 'div' | 'article' | 'section' }

function Card({ as: Tag = 'div', className = '', ...rest }: CardProps) {
  return <Tag {...rest} className={`card ${className}`} />
}

export function Concert() {
  return <Card as="article" className="friday">The Blue Notes</Card>
}
