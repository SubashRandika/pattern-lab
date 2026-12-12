import { createSetting } from '@/lib/local-setting'
import type { Choice } from './grade'

/** An assessment that has been started and not finished. Kept so a reload does not lose it. */
export type Attempt = { seed: number; answers: Record<string, Choice> }
type Attempts = Record<string, Attempt>

const isObject = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null && !Array.isArray(value)
const isAttempts = (value: unknown): value is Attempts =>
  isObject(value) && Object.values(value).every((a) => isObject(a) && typeof a.seed === 'number' && isObject(a.answers) && Object.values(a.answers).every((c) => typeof c === 'string'))

/** Unfinished attempts, by lesson. */
export const attempts = createSetting<Attempts>('pl-attempts', {}, isAttempts)

export function startAttempt(lessonId: string) {
  attempts.set({ ...attempts.get(), [lessonId]: { seed: Math.floor(Math.random() * 2 ** 32), answers: {} } })
}

export function saveAnswer(lessonId: string, questionId: string, choice: Choice) {
  const all = attempts.get()
  const attempt = all[lessonId]
  if (attempt) attempts.set({ ...all, [lessonId]: { ...attempt, answers: { ...attempt.answers, [questionId]: choice } } })
}

export function endAttempt(lessonId: string) {
  attempts.set(Object.fromEntries(Object.entries(attempts.get()).filter(([id]) => id !== lessonId)))
}
