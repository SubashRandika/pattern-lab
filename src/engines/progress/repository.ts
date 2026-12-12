import { withDatabase } from '@/lib/database'
import { parseEvidence, type Evidence } from './evidence'

/** Where evidence is kept. A future cloud version implements the same two methods. */
export interface ProgressRepository {
  /** `rejected` counts stored records that could not be read. They are left in place, not deleted. */
  load(): Promise<{ evidence: Evidence[]; rejected: number }>
  /** Saves all of the records or none of them. Saving one again changes nothing. */
  save(evidence: readonly Evidence[]): Promise<void>
}

/** Rejects when the browser has no usable storage. */
export async function createIndexedDbRepository(): Promise<ProgressRepository> {
  await withDatabase(async () => {})
  return {
    async load() {
      const stored = await withDatabase((db) => db.getAll('evidence'))
      const evidence = stored.map((record) => parseEvidence(record)).filter((record) => record !== null)
      evidence.sort((a, b) => a.at.localeCompare(b.at))
      return { evidence, rejected: stored.length - evidence.length }
    },
    save: (evidence) => withDatabase(async (db) => {
      const tx = db.transaction('evidence', 'readwrite')
      await Promise.all([...evidence.map((record) => tx.store.put(record)), tx.done])
    }),
  }
}
