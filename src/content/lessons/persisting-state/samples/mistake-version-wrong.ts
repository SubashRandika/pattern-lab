import type { Answers } from './clues'
import type { Store } from './storage'

export function readSave(storage: Store): Answers {
  const save = JSON.parse(storage.getItem('crossword') ?? '{"version":2,"answers":{}}')
  if (save.version !== 2) return {} // made by an older app
  return save.answers
}
