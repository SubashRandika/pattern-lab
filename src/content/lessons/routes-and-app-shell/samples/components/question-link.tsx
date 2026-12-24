// components/menu-link.tsx
'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export function MenuLink({ href, name }: { href: string; name: string }) {
  const pathname = usePathname()
  const here = pathname.startsWith(href)
  return <Link href={href} aria-current={here ? 'page' : undefined}>{name}</Link>
}
