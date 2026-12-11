import { CircleDashed, CircleDot } from 'lucide-react'

/** Where the learner is with one lesson. The icon differs as well as the colour. */
export function LevelBadge({ level, loading = false }: { level: string; loading?: boolean }) {
  const started = level !== 'Not Started'
  const Icon = started ? CircleDot : CircleDashed
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-0.5 font-mono text-xs ${started ? 'border-accent text-accent' : 'border-line text-fg-2'} ${loading ? 'invisible' : ''}`}>
      <Icon aria-hidden className="size-3.5" />{level}
    </span>
  )
}
