import { openDB, type DBSchema } from 'idb'
import { parseEvidence, type Evidence } from './evidence'

/** Where evidence is kept. A future cloud version implements the same two methods. */
export interface ProgressRepository {
  /** `rejected` counts stored records that could not be read. They are left in place, not deleted. */
  load(): Promise<{ evidence: Evidence[]; rejected: number }>
  add(evidence: Evidence): Promise<void>
}

interface Schema extends DBSchema {
  evidence: { key: string; value: Evidence }
}

/** Rejects when the browser has no usable storage. */
export async function createIndexedDbRepository(): Promise<ProgressRepository> {
  const db = await openDB<Schema>('patternlab', 1, {
    upgrade(db, oldVersion) {
      if (oldVersion < 1) db.createObjectStore('evidence', { keyPath: 'id' })
    },
    // Another tab is running a newer version: let it upgrade the database.
    blocking: () => db.close(),
  })
  return {
    async load() {
      const stored = await db.getAll('evidence')
      const evidence = stored.map((record) => parseEvidence(record)).filter((record) => record !== null)
      evidence.sort((a, b) => a.at.localeCompare(b.at))
      return { evidence, rejected: stored.length - evidence.length }
    },
    async add(evidence) {
      await db.add('evidence', evidence)
    },
  }
}
