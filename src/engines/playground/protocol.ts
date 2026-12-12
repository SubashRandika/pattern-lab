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
