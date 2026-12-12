import { toLocalDay } from '@/lib/day'
import { EVIDENCE_VERSION, type Evidence, type EvidenceInput } from './evidence'
import { noPending, type Pending } from './pending'
import type { ProgressRepository } from './repository'

export type ProgressSnapshot = {
  status: 'loading' | 'ready'
  evidence: readonly Evidence[]
  rejected: number
  /** `memory`: the browser allows no storage. `failed`: the latest save did not work. */
  storage: 'saved' | 'memory' | 'failed'
}

export const loadingSnapshot: ProgressSnapshot = { status: 'loading', evidence: [], rejected: 0, storage: 'saved' }

/** crypto.randomUUID only exists on https and localhost, so it is missing when testing on a phone over the local network. */
const newId = () => crypto.randomUUID?.() ?? Array.from(crypto.getRandomValues(new Uint32Array(4)), (n) => n.toString(16)).join('-')

/** Opening or completing a section, or starting a challenge, is worth recording once a day. Results always are. */
function isRepeat(input: EvidenceInput, localDay: string, existing: readonly Evidence[]) {
  const today = existing.filter((e) => e.type === input.type && e.lessonId === input.lessonId && e.localDay === localDay)
  if (input.type === 'challenge-started') return today.length > 0
  return (input.type === 'section-opened' || input.type === 'section-completed') && today.some((e) => 'section' in e && e.section === input.section)
}

const inOrder = (evidence: readonly Evidence[]) => evidence.toSorted((a, b) => a.at.localeCompare(b.at))

/** `onSaved` is called after anything is saved, so that other tabs can be told. */
export function createProgressStore(open: () => Promise<ProgressRepository>, now = () => new Date(), onSaved = () => {}, pending: Pending = noPending) {
  let snapshot = loadingSnapshot
  let repository: ProgressRepository | null = null
  let loading: Promise<void> | null = null
  /** Records that could not be saved. They are tried again with the next one. */
  let unsaved: readonly Evidence[] = []
  const listeners = new Set<() => void>()

  function update(change: Partial<ProgressSnapshot>) {
    snapshot = { ...snapshot, ...change }
    listeners.forEach((listener) => listener())
  }

  async function start() {
    try {
      const opened = await open()
      const saved = await opened.load()
      const known = new Set(saved.evidence.map((e) => e.id))
      const left = pending.read()
      pending.remove(left.filter((e) => known.has(e.id)))
      unsaved = left.filter((e) => !known.has(e.id))
      repository = opened
      update({ status: 'ready', ...saved, evidence: inOrder([...saved.evidence, ...unsaved]) })
    } catch {
      update({ status: 'ready', storage: 'memory' })
      return
    }
    // Not awaited: what is on screen does not have to wait for it.
    if (unsaved.length > 0) void save()
  }

  /** Saves everything that is not saved yet. */
  async function save() {
    const saving = unsaved
    try {
      await repository!.save(saving)
      unsaved = unsaved.filter((e) => !saving.includes(e))
      pending.remove(saving)
      if (snapshot.storage === 'failed' && unsaved.length === 0) update({ storage: 'saved' })
      onSaved()
    } catch {
      update({ storage: 'failed' })
    }
  }
  const load = () => (loading ??= start())

  return {
    getSnapshot: () => snapshot,
    load,
    subscribe(listener: () => void) {
      listeners.add(listener)
      void load()
      return () => {
        listeners.delete(listener)
      }
    },
    async record(input: EvidenceInput) {
      await load()
      const time = now()
      const localDay = toLocalDay(time)
      if (isRepeat(input, localDay, snapshot.evidence)) return
      const evidence: Evidence = { ...input, id: newId(), v: EVIDENCE_VERSION, at: time.toISOString(), localDay }
      update({ evidence: [...snapshot.evidence, evidence] })
      if (!repository) return
      unsaved = [...unsaved, evidence]
      pending.add(evidence)
      await save()
    },
    /** Adds records from another browser, leaving out those already here. Rejects, changing nothing, when they cannot be saved. */
    async merge(incoming: readonly Evidence[]): Promise<{ added: number }> {
      await load()
      const newIn = (existing: readonly Evidence[]) => {
        const known = new Set(existing.map((e) => e.id))
        return incoming.filter(({ id }) => !known.has(id) && known.add(id))
      }
      if (repository) {
        await repository.save(newIn(snapshot.evidence))
        onSaved()
      }
      // Something may have been recorded while saving.
      const added = newIn(snapshot.evidence)
      if (added.length > 0) update({ evidence: inOrder([...snapshot.evidence, ...added]) })
      return { added: added.length }
    },
    /** Reads the saved records again, because another tab has added some. */
    async refresh() {
      await load()
      try {
        const saved = await repository?.load()
        if (!saved) return
        const known = new Set(snapshot.evidence.map((e) => e.id))
        const added = saved.evidence.filter((e) => !known.has(e.id))
        if (added.length > 0) update({ evidence: inOrder([...snapshot.evidence, ...added]) })
      } catch { /* what is on screen stays */ }
    },
  }
}
