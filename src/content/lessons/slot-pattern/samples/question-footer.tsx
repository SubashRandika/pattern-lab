import type { ReactNode } from 'react'

type CardProps = { title: string; icon?: ReactNode; footer?: ReactNode }

export function Card({ title, icon, footer }: CardProps) {
  const hasIcon = icon != null
  return (
    <section>
      {hasIcon && <div className="icon">{icon}</div>}
      <h2>{title}</h2>
      <footer className="grey-bar">{footer}</footer>
    </section>
  )
}

export const Hours = () => <Card title="Open until 18:00" />
