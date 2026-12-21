import type { Answers } from './clues'
import type { Store } from './storage'

export const saveKey = 'crossword'
type Save = { version: 2; answers: Answers }

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null && !Array.isArray(value)
const isTexts = (values: unknown[]): values is string[] => values.every((value) => typeof value === 'string')

/** The answers in anything this app has ever saved, or null when it is something else. */
function answersIn(saved: unknown): Answers | null {
  // Version 1 was a list, in the order of the clues.
  if (Array.isArray(saved) && isTexts(saved)) return { '1a': saved[0] ?? '', '2d': saved[1] ?? '', '3a': saved[2] ?? '' }
  if (isRecord(saved) && saved.version === 2 && isRecord(saved.answers) && isTexts(Object.values(saved.answers))) return saved.answers as Answers
  return null
}

/** Never throws: no save, a broken one and a storage that refuses all give an empty puzzle. */
export function readSave(storage: Store): Answers {
  try {
    return answersIn(JSON.parse(storage.getItem(saveKey) ?? 'null')) ?? {}
  } catch {
    return {}
  }
}

/** Adds the changes to what is saved. Says whether it worked. */
export function writeSave(storage: Store, changes: Answers): boolean {
  try {
    const save: Save = { version: 2, answers: { ...readSave(storage), ...changes } }
    storage.setItem(saveKey, JSON.stringify(save))
    return true
  } catch {
    return false
  }
}
