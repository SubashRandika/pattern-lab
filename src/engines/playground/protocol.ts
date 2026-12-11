import type { CodeError } from './compile'

/** Sent by the app to the sandbox. `files` are already compiled. */
export type RunMessage = { type: 'run'; runId: number; files: Record<string, string>; entry: string; component: string }

export type ConsoleLevel = 'log' | 'info' | 'warn' | 'error'

/** Sent by the sandbox to the app. */
export type SandboxMessage =
  | { type: 'ready' }
  | { type: 'alive' }
  | { type: 'rendered'; runId: number }
  | { type: 'console'; runId: number; level: ConsoleLevel; text: string }
  | { type: 'error'; runId: number; error: CodeError }
