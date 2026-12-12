import type { CheckResult } from '@/lib/checks'
import type { CodeError } from './compile'

/** Sent by the app to the sandbox. `files` are already compiled. */
export type RunMessage = { type: 'run'; runId: number; files: Record<string, string>; entry: string; component: string }
/** Asks the challenge page to check the exports of `target`. `spec` is compiled too. */
export type CheckMessage = { type: 'check'; runId: number; files: Record<string, string>; target: string; spec: string }

export type ConsoleLevel = 'log' | 'info' | 'warn' | 'error'

/** Sent by the sandbox to the app. */
export type SandboxMessage =
  | { type: 'ready' }
  | { type: 'alive' }
  | { type: 'rendered'; runId: number }
  | { type: 'console'; runId: number; level: ConsoleLevel; text: string }
  | { type: 'error'; runId: number; error: CodeError }
  | { type: 'checked'; runId: number; results: CheckResult[] }

/** Longer text is cut, so one message cannot slow down the app. */
export const maxText = 10_000

type Raw = Record<string, unknown>
const isRaw = (value: unknown): value is Raw => typeof value === 'object' && value !== null
const isText = (value: unknown): value is string => typeof value === 'string'
const isPlace = (value: unknown): value is number | null => value === null || Number.isInteger(value)
const cut = (text: string) => (text.length > maxText ? `${text.slice(0, maxText)}… (${text.length - maxText} more characters)` : text)
const levels: readonly unknown[] = ['log', 'info', 'warn', 'error'] satisfies ConsoleLevel[]

function readResult(value: unknown): CheckResult | null {
  if (!isRaw(value) || !isText(value.name)) return null
  const name = cut(value.name)
  if (value.passed === true) return { name, passed: true }
  return value.passed === false && isText(value.message) ? { name, passed: false, message: cut(value.message), thrown: value.thrown === true } : null
}

/**
 * Checks a message from the sandbox. Learner code shares that page and could send anything,
 * so the app uses only what this returns. Null means the message is not one of ours.
 */
export function readMessage(value: unknown): SandboxMessage | null {
  if (!isRaw(value)) return null
  const { type, runId } = value
  if (type === 'ready' || type === 'alive') return { type }
  if (typeof runId !== 'number') return null
  switch (type) {
    case 'rendered': return { type, runId }
    case 'console': return isText(value.text) && levels.includes(value.level) ? { type, runId, level: value.level as ConsoleLevel, text: cut(value.text) } : null
    case 'error': {
      const { error } = value
      if (!isRaw(error) || !isText(error.file) || !isText(error.message) || !isPlace(error.line) || !isPlace(error.column)) return null
      return { type, runId, error: { file: error.file, line: error.line, column: error.column, message: cut(error.message) } }
    }
    case 'checked': {
      const results = Array.isArray(value.results) ? value.results.map(readResult) : []
      return results.length > 0 && results.every((r) => r !== null) ? { type, runId, results } : null
    }
    default: return null
  }
}
