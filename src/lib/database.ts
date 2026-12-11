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
export async function openDatabase(): Promise<IDBPDatabase<Schema>> {
  const db = await openDB<Schema>('patternlab', databaseVersion, {
    upgrade(db, oldVersion) {
      if (oldVersion < 1) db.createObjectStore('evidence', { keyPath: 'id' })
      if (oldVersion < 2) db.createObjectStore('drafts', { keyPath: 'key' })
    },
    // Another tab is running a newer version: let it upgrade the database.
    blocking: () => db.close(),
  })
  return db
}
