import { withDatabase } from '@/lib/database'

const isFiles = (value: unknown): value is Record<string, string> =>
  typeof value === 'object' && value !== null && Object.values(value).every((v) => typeof v === 'string')

/** The learner's saved files, or null when there are none or they cannot be read. */
export async function loadDraft(key: string): Promise<Record<string, string> | null> {
  try {
    const draft = await withDatabase((db) => db.get('drafts', key))
    return draft && isFiles(draft.files) ? draft.files : null
  } catch {
    return null
  }
}

/** Returns false when the browser would not save it. */
export async function saveDraft(key: string, files: Record<string, string>): Promise<boolean> {
  try {
    await withDatabase((db) => db.put('drafts', { key, files, savedAt: new Date().toISOString() }))
    return true
  } catch {
    return false
  }
}

export async function deleteDraft(key: string): Promise<void> {
  try {
    await withDatabase((db) => db.delete('drafts', key))
  } catch { /* nothing to delete */ }
}
