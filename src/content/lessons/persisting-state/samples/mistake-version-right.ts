import type { Answers } from './clues'
import type { Store } from './storage'

export function readSave(storage: Store): Answers {
  const save = JSON.parse(storage.getItem('crossword') ?? '{"version":2,"answers":{}}')
  if (Array.isArray(save)) return { '1a': save[0], '2d': save[1], '3a': save[2] } // version 1
  return save.answers
}
