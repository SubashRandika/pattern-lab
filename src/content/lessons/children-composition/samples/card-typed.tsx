import { useId, type ComponentProps } from 'react'

type CardProps = ComponentProps<'section'> & { title: string }

export function Card({ title, children, ...rest }: CardProps) {
  const id = useId()
  return (
    <section aria-labelledby={id} {...rest}>
      <h2 id={id}>{title}</h2>
      {children}
    </section>
  )
}

export function App() {
  return <Card title="Team" className="wide"><p>Two people</p></Card>
}
