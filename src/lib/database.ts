import { openDB, type DBSchema, type IDBPDatabase } from 'idb'

/** One draft of a playground: the learner's version of every file. */
export type Draft = { key: string; files: Record<string, string>; savedAt: string }

export interface Schema extends DBSchema {
  /** Checked by the progress engine whenever it is read, so stored as unknown. */
  evidence: { key: string; value: { id: string } }
  drafts: { key: string; value: Draft }
}

export const databaseVersion = 2

/**
 * Opens PatternLab's database, creating or upgrading it. Each version adds to the last, so data is never lost.
 * Rejects when the browser has no usable storage, or the database belongs to a newer version of the app.
 */
async function openDatabase(): Promise<IDBPDatabase<Schema>> {
  return openDB<Schema>('patternlab', databaseVersion, {
    upgrade(db, oldVersion) {
      if (oldVersion < 1) db.createObjectStore('evidence', { keyPath: 'id' })
      if (oldVersion < 2) db.createObjectStore('drafts', { keyPath: 'key' })
    },
    // Another tab is running a newer version: let it upgrade the database.
    blocking: (_old, _new, event) => (event.target as IDBDatabase).close(),
  })
}

/** Opens the database for one task, then closes it. A lasting connection would break whenever the browser closes it. */
export async function withDatabase<T>(task: (db: IDBPDatabase<Schema>) => Promise<T>): Promise<T> {
  const db = await openDatabase()
  try {
    return await task(db)
  } finally {
    db.close()
  }
}
