'use client'
import type { ReactNode } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ChartNoAxesColumn, LayoutDashboard, Library, Menu, Route, Settings, Swords } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogClose } from '@/components/ui/overlays'
import { Logo } from '@/components/ui/logo'
import { ThemeToggle } from './theme-toggle'

const items = [
  { href: '/', label: 'Lab Overview', icon: LayoutDashboard },
  { href: '/library', label: 'Pattern Library', icon: Library, also: '/patterns' },
  { href: '/paths', label: 'Learning Paths', icon: Route },
  { href: '/challenges', label: 'Challenge Arena', icon: Swords },
  { href: '/mastery', label: 'Mastery Tracker', icon: ChartNoAxesColumn },
  { href: '/settings', label: 'Settings', icon: Settings },
]

function NavLinks({ inDialog = false }: { inDialog?: boolean }) {
  const path = usePathname()
  return (
    <nav aria-label="Main">
      <ul className="space-y-1">
        {items.map(({ href, label, icon: Icon, also }) => {
          const active = href === '/' ? path === '/' : path.startsWith(href) || (also ? path.startsWith(also) : false)
          const link = (
            <Link href={href} aria-current={active ? 'page' : undefined}
              className={`flex items-center gap-3 rounded-control px-3 py-2.5 ${active ? 'bg-accent-soft font-medium text-fg' : 'text-fg-2 hover:bg-hover hover:text-fg'}`}>
              <Icon aria-hidden className={`size-4 ${active ? 'text-accent' : ''}`} />{label}
            </Link>
          )
          return <li key={href}>{inDialog ? <DialogClose asChild>{link}</DialogClose> : link}</li>
        })}
      </ul>
    </nav>
  )
}

const brand = <Link href="/" className="flex items-center gap-2.5 font-display text-lg font-semibold"><Logo />PatternLab</Link>

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="lg:grid lg:grid-cols-[15rem_minmax(0,1fr)]">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-control focus:bg-elevated focus:p-3">Skip to content</a>
      <aside className="sticky top-0 hidden h-dvh flex-col gap-8 border-r border-line bg-surface p-4 lg:flex">
        <div className="px-2 pt-2">{brand}</div>
        <NavLinks />
        <div className="mt-auto"><ThemeToggle /></div>
      </aside>
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-line bg-surface px-4 py-2 lg:hidden">
        {brand}
        <div className="flex">
          <ThemeToggle />
          <Dialog side="left" title="Menu" trigger={<Button variant="ghost" size="icon" aria-label="Open menu"><Menu aria-hidden className="size-5" /></Button>}><NavLinks inDialog /></Dialog>
        </div>
      </header>
      <main id="main" tabIndex={-1} className="lab-grid min-h-dvh px-4 py-8 outline-none md:px-8 lg:px-10"><div className="mx-auto max-w-6xl">{children}</div></main>
    </div>
  )
}
