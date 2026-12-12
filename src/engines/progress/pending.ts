import { parseEvidence, type Evidence } from './evidence'

/** Records on their way to the database. Saving there takes a moment, and closing the page in that moment would lose them. */
export interface Pending {
  add(evidence: Evidence): void
  remove(evidence: readonly Evidence[]): void
  /** Records that an earlier visit did not finish saving. */
  read(): Evidence[]
}

const prefix = 'pl-pending:'

/** Local Storage saves at once. Each record has its own key, so that tabs do not overwrite each other's. */
export const localPending: Pending = {
  add(evidence) {
    try { localStorage.setItem(prefix + evidence.id, JSON.stringify(evidence)) } catch { /* blocked or full: the database is tried anyway */ }
  },
  remove(evidence) {
    try { for (const { id } of evidence) localStorage.removeItem(prefix + id) } catch { /* nothing was kept */ }
  },
  read() {
    try {
      return Object.keys(localStorage).filter((key) => key.startsWith(prefix)).flatMap((key) => {
        try {
          return parseEvidence(JSON.parse(localStorage.getItem(key) ?? '')) ?? []
        } catch {
          return []
        }
      })
    } catch {
      return []
    }
  },
}

export const noPending: Pending = { add() {}, remove() {}, read: () => [] }
