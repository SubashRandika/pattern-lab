import type { ComponentProps } from 'react'

type CardProps = ComponentProps<'div'> & { as?: 'div' | 'article' | 'section' }

function Card({ as: Tag = 'div', ...rest }: CardProps) {
  return <Tag className="card" {...rest} />
}

export function Concert() {
  return <Card as="article" className="friday">The Blue Notes</Card>
}
