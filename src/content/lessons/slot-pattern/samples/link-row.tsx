import NextLink from 'next/link'
import type { ComponentType, ReactNode } from 'react'

type LinkProps = { href: string; className?: string; children: ReactNode }
const PlainLink = (props: LinkProps) => <a {...props} />

export function LinkRow({ title, href, Link = PlainLink }: { title: string; href: string; Link?: ComponentType<LinkProps> }) {
  return <li><Link href={href} className="row-link">{title}</Link></li>
}

export function App() {
  return (
    <ul>
      <LinkRow title="Dune" href="/books/dune" Link={NextLink} />
      <LinkRow title="The library’s own site" href="https://library.example" />
    </ul>
  )
}
