import type { ReactNode } from 'react'
import { CircleAlert, CircleCheck, Info, TriangleAlert } from 'lucide-react'

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-card border border-line bg-surface p-5 ${className}`}>{children}</div>
}

type Tone = 'neutral' | 'accent' | 'violet' | 'success' | 'warning' | 'error' | 'info'
const tones: Record<Tone, string> = {
  neutral: 'text-fg-2', accent: 'text-accent', violet: 'text-violet-text', success: 'text-success', warning: 'text-warning', error: 'text-error', info: 'text-info',
}
const icons = { success: CircleCheck, warning: TriangleAlert, error: CircleAlert, info: Info }

/** Status tones carry an icon, so colour is never the only signal. */
export function Badge({ tone = 'neutral', children }: { tone?: Tone; children: ReactNode }) {
  const Icon = tone in icons ? icons[tone as keyof typeof icons] : null
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-line px-2.5 py-0.5 font-mono text-xs ${tones[tone]}`}>
      {Icon && <Icon aria-hidden className="size-3.5" />}{children}
    </span>
  )
}

export function Progress({ label, value, max = 100 }: { label: string; value: number; max?: number }) {
  return (
    <div>
      <div className="mb-1.5 flex justify-between gap-4 text-sm"><span>{label}</span><span className="font-mono text-fg-2">{value}/{max}</span></div>
      <div role="progressbar" aria-label={label} aria-valuenow={value} aria-valuemin={0} aria-valuemax={max} className="h-2 overflow-hidden rounded-full bg-inset">
        <div className="h-full rounded-full bg-accent" style={{ width: `${(value / max) * 100}%` }} />
      </div>
    </div>
  )
}

export function CodeBlock({ title, code }: { title: string; code: string }) {
  return (
    <figure className="overflow-hidden rounded-card border border-line bg-code">
      <figcaption className="border-b border-line px-4 py-2 font-mono text-xs text-fg-2">{title}</figcaption>
      <pre tabIndex={0} role="region" aria-label={`Code: ${title}`} className="overflow-x-auto p-4 font-mono text-[13px] leading-6"><code>{code}</code></pre>
    </figure>
  )
}

export function Message({ kind, title, children, action }: { kind: 'empty' | 'error' | 'success'; title: string; children: ReactNode; action?: ReactNode }) {
  const Icon = kind === 'error' ? CircleAlert : kind === 'success' ? CircleCheck : Info
  const color = kind === 'error' ? 'text-error' : kind === 'success' ? 'text-success' : 'text-accent'
  return (
    <div role={kind === 'error' ? 'alert' : 'status'} className="rounded-card border border-dashed border-line p-8 text-center">
      <Icon aria-hidden className={`mx-auto mb-3 size-6 ${color}`} />
      <p className="font-display text-lg font-semibold">{title}</p>
      <p className="mx-auto mt-1 max-w-md text-fg-2">{children}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  )
}

export function Skeleton({ className = 'h-4 w-full' }: { className?: string }) {
  return <div aria-hidden className={`animate-pulse rounded-control bg-line ${className}`} />
}

/** Says plainly that something is not finished. */
export function Note({ label, children }: { label: string; children: ReactNode }) {
  return <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-fg-2"><Badge tone="info">{label}</Badge>{children}</p>
}

export function PageHeader({ title, children }: { title: string; children: ReactNode }) {
  return <header className="mb-8"><h1 className="text-3xl font-semibold md:text-4xl">{title}</h1><p className="mt-2 max-w-2xl text-fg-2">{children}</p></header>
}
