import { sections, type SectionId } from '@/lib/sections'

/** What the learner did. Everything else (levels, streaks, achievements) is calculated from these records. */
export type EvidenceInput = { lessonId: string } & (
  | { type: 'section-opened' | 'section-completed'; section: SectionId }
  | { type: 'assessment-submitted'; score: number; wrong: readonly string[] }
  | { type: 'challenge-run'; passed: number; total: number; assisted: boolean }
  /** `challenge-started`: the learner changed the starter code for the first time that day. */
  | { type: 'challenge-started' | 'solution-revealed' }
)
export type Evidence = EvidenceInput & { id: string; v: typeof EVIDENCE_VERSION; at: string; localDay: string }

export const EVIDENCE_VERSION = 1

type Raw = Record<string, unknown>
/** `upgrades[n]` turns a version n record into version n + 1. Add one here whenever EVIDENCE_VERSION goes up. */
type Upgrades = Record<number, (old: Raw) => Raw>
const currentUpgrades: Upgrades = {}

const isRaw = (value: unknown): value is Raw => typeof value === 'object' && value !== null && !Array.isArray(value)
const isText = (value: unknown): value is string => typeof value === 'string' && value !== ''
const isCount = (value: unknown): value is number => Number.isInteger(value) && (value as number) >= 0

function hasValidDetails(r: Raw): boolean {
  switch (r.type) {
    case 'section-opened':
    case 'section-completed':
      return sections.some((s) => s.id === r.section)
    case 'assessment-submitted':
      return typeof r.score === 'number' && r.score >= 0 && r.score <= 100 && Array.isArray(r.wrong) && r.wrong.every(isText)
    case 'challenge-run':
      return isCount(r.passed) && isCount(r.total) && r.total > 0 && r.passed <= r.total && typeof r.assisted === 'boolean'
    case 'challenge-started':
    case 'solution-revealed':
      return true
    default:
      return false
  }
}

function upgrade(record: Raw, upgrades: Upgrades): Raw | null {
  let current = record
  while (typeof current.v === 'number' && current.v < EVIDENCE_VERSION) {
    const from = current.v
    const step = upgrades[from]
    if (!step) return null
    try {
      current = step(current)
    } catch {
      return null
    }
    if (typeof current.v !== 'number' || current.v <= from) return null
  }
  return current.v === EVIDENCE_VERSION ? current : null
}

/** Checks a stored record, upgrading it if it is old. Returns null when it cannot be trusted. */
export function parseEvidence(value: unknown, upgrades: Upgrades = currentUpgrades): Evidence | null {
  if (!isRaw(value)) return null
  const record = upgrade(value, upgrades)
  if (!record || !isText(record.id) || !isText(record.lessonId)) return null
  if (!isText(record.at) || Number.isNaN(Date.parse(record.at))) return null
  if (!isText(record.localDay) || !/^\d{4}-\d{2}-\d{2}$/.test(record.localDay)) return null
  return hasValidDetails(record) ? (record as Evidence) : null
}

/** The learner's calendar day as YYYY-MM-DD. Streaks use this rather than UTC. */
export function toLocalDay(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}
