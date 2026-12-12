import { CircleDashed, CircleDot } from 'lucide-react'

/** Where the learner is with one lesson. The icon differs as well as the words. */
export function Level({ level, loading = false }: { level: string; loading?: boolean }) {
  const started = level !== 'Not Started'
  const Icon = started ? CircleDot : CircleDashed
  return <span className={`inline-flex items-center gap-1.5 whitespace-nowrap ${started ? 'font-bold text-fg' : 'text-fg-2'} ${loading ? 'invisible' : ''}`}><Icon aria-hidden className="size-4" />{level}</span>
}
