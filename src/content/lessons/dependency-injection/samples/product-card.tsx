import type { ComponentType, ReactNode } from 'react'

type LinkProps = { href: string; children: ReactNode }
const PlainLink = (props: LinkProps) => <a {...props} />

type Props = { name: string; href: string; Link?: ComponentType<LinkProps> }

// This card is in a library. It does not know the router of the app.
export function ProductCard({ name, href, Link = PlainLink }: Props) {
  return (
    <article>
      <h3>{name}</h3>
      <Link href={href}>Look at it</Link>
    </article>
  )
}
