import type { ReactNode } from 'react'
import { CircleAlert, CircleCheck, Info, TriangleAlert } from 'lucide-react'

/** The space around a page that does not fill the window. */
export function Page({ children }: { children: ReactNode }) {
  return <div className="mx-auto max-w-[90rem] px-5 py-10 md:px-8">{children}</div>
}

/** A part of a page. A thick rule separates it from what comes before. */
export function Region({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`border-t-[3px] border-fg py-6 ${className}`}>{children}</div>
}

type Tone = 'success' | 'warning' | 'error' | 'info'
const tones: Record<Tone, string> = { success: 'text-success', warning: 'text-warning', error: 'text-error', info: 'text-fg' }
const icons = { success: CircleCheck, warning: TriangleAlert, error: CircleAlert, info: Info }

/** A status in words. The icon differs as well, so colour is never the only signal. */
export function Status({ tone, children }: { tone: Tone; children: ReactNode }) {
  const Icon = icons[tone]
  return <span className={`inline-flex items-baseline gap-1.5 font-bold ${tones[tone]}`}><Icon aria-hidden className="size-4 shrink-0 self-center" />{children}</span>
}

export function Progress({ label, value, max = 100 }: { label: string; value: number; max?: number }) {
  return (
    <div>
      <div className="mb-2 flex justify-between gap-4"><span>{label}</span><span className="text-fg-2">{value} of {max}</span></div>
      <div role="progressbar" aria-label={label} aria-valuenow={value} aria-valuemin={0} aria-valuemax={max} className="meaningful h-2.5 bg-line">
        <div className="h-full bg-accent" style={{ width: `${(value / max) * 100}%` }} />
      </div>
    </div>
  )
}

/** A short row of marks, one per section, filled when done. */
export function Pips({ done, total, label }: { done: number; total: number; label: string }) {
  return (
    <span role="img" aria-label={`${done} of ${total} ${label}`} className="flex gap-1">
      {Array.from({ length: total }, (_, i) => <span key={i} className={`meaningful h-1.5 max-w-7 flex-1 ${i < done ? 'bg-accent' : 'bg-line'}`} />)}
    </span>
  )
}

export function Message({ kind, title, children, action }: { kind: 'empty' | 'error' | 'success'; title: string; children: ReactNode; action?: ReactNode }) {
  const Icon = kind === 'error' ? CircleAlert : kind === 'success' ? CircleCheck : Info
  const color = kind === 'error' ? 'text-error' : kind === 'success' ? 'text-success' : 'text-fg'
  return (
    <div role={kind === 'error' ? 'alert' : 'status'} className="border-y-[3px] border-fg py-10">
      <p className="flex items-center gap-3 font-display text-2xl font-bold"><Icon aria-hidden className={`size-6 shrink-0 ${color}`} />{title}</p>
      <p className="mt-2 max-w-xl text-fg-2">{children}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}

export function Skeleton({ className = 'h-4 w-full' }: { className?: string }) {
  return <div aria-hidden className={`animate-pulse bg-line ${className}`} />
}

/** Says plainly that something is not finished. */
export function Note({ label, children }: { label: string; children: ReactNode }) {
  return <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-fg-2"><Status tone="info">{label}</Status>{children}</p>
}

export function PageHeader({ title, children }: { title: string; children: ReactNode }) {
  return <header className="mb-8"><h1 className="text-4xl md:text-5xl">{title}</h1><p className="mt-3 max-w-2xl text-lg text-fg-2">{children}</p></header>
}
