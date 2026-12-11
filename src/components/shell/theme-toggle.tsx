'use client'
import { useSyncExternalStore } from 'react'
import { Moon, Sun } from 'lucide-react'
import { Button } from '@/components/ui/button'

type Theme = 'dark' | 'light'

const listeners = new Set<() => void>()
const subscribe = (fn: () => void) => { listeners.add(fn); return () => { listeners.delete(fn) } }
const read = (): Theme => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark')

export function ThemeToggle() {
  const theme = useSyncExternalStore<Theme>(subscribe, read, () => 'dark')
  const next: Theme = theme === 'dark' ? 'light' : 'dark'
  function toggle() {
    document.documentElement.dataset.theme = next
    try { localStorage.setItem('pl-theme', next) } catch { /* storage unavailable: theme lasts for this visit */ }
    listeners.forEach((fn) => fn())
  }
  return <Button variant="ghost" size="icon" onClick={toggle} aria-label={`Switch to ${next} theme`}>{theme === 'dark' ? <Sun aria-hidden className="size-4" /> : <Moon aria-hidden className="size-4" />}</Button>
}
