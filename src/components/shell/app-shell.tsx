'use client'
import type { ReactNode } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogClose } from '@/components/ui/dialog'
import { Logo } from '@/components/ui/logo'
import { ThemeToggle } from './theme-toggle'

const items = [
  { href: '/', label: 'Lab Overview' },
  { href: '/library', label: 'Pattern Library', also: ['/patterns', '/guides'] },
  { href: '/paths', label: 'Learning Paths' },
  { href: '/challenges', label: 'Challenge Arena' },
  { href: '/mastery', label: 'Mastery Tracker' },
  { href: '/settings', label: 'Settings' },
]

function NavLinks({ inDialog = false }: { inDialog?: boolean }) {
  const path = usePathname()
  return (
    <nav aria-label="Main" className={inDialog ? '' : 'min-w-0 flex-1'}>
      <ul className={inDialog ? 'space-y-1' : 'flex items-center gap-1'}>
        {items.map(({ href, label, also }) => {
          const active = href === '/' ? path === '/' : [href, ...(also ?? [])].some((start) => path.startsWith(start))
          const link = (
            <Link href={href} aria-current={active ? 'page' : undefined}
              className={`block whitespace-nowrap rounded-control px-3 py-2 ${active ? 'font-extrabold text-fg' : 'text-fg-2 hover:bg-hover hover:text-fg'}`}>{label}</Link>
          )
          return <li key={href} className={inDialog || href !== '/settings' ? '' : 'ml-auto'}>{inDialog ? <DialogClose asChild>{link}</DialogClose> : link}</li>
        })}
      </ul>
    </nav>
  )
}

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:bg-bg focus:p-3">Skip to content</a>
      <header className="sticky top-0 z-30 flex h-bar items-center gap-4 border-b-[3px] border-fg bg-bg px-5 md:px-8">
        <Link href="/" className="flex items-center gap-2.5 font-display text-xl font-bold"><Logo />PatternLab</Link>
        <div className="hidden min-w-0 flex-1 lg:flex"><NavLinks /></div>
        <div className="ml-auto flex">
          <ThemeToggle />
          <div className="lg:hidden"><Dialog side="left" title="Menu" trigger={<Button variant="ghost" size="icon" aria-label="Open menu"><Menu aria-hidden className="size-5" /></Button>}><NavLinks inDialog /></Dialog></div>
        </div>
      </header>
      <main id="main" tabIndex={-1} className="outline-none">{children}</main>
    </>
  )
}
