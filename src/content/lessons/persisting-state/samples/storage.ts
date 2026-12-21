/** What the puzzle needs from a storage. */
export type Store = Pick<Storage, 'getItem' | 'setItem'>

/** The browser’s own. Asking for `localStorage` can already fail, so it is asked for only when it is used. */
export const browserStorage: Store = {
  getItem: (key) => localStorage.getItem(key),
  setItem: (key, value) => localStorage.setItem(key, value),
}

/** Keeps values until the page is closed. The playground has no `localStorage`, and tests are easier without it. */
export function pretendStorage(values: Record<string, string> = {}) {
  const store = {
    values,
    /** Set it to true, and the storage refuses, as a full one does. */
    full: false,
    getItem: (key: string) => store.values[key] ?? null,
    setItem(key: string, value: string) {
      if (store.full) throw new DOMException('The storage is full.', 'QuotaExceededError')
      store.values[key] = value
    },
  }
  return store
}
