import { parseEvidence, type Evidence } from './evidence'

const APP = 'patternlab'
/** Goes up only if the file itself changes shape. Each record has its own version. */
const FORMAT = 1

export function writeProgressFile(evidence: readonly Evidence[], now: Date): string {
  return JSON.stringify({ app: APP, format: FORMAT, exportedAt: now.toISOString(), evidence }, null, 1)
}

export type ProgressFile = { ok: true; evidence: Evidence[]; /** Records that could not be read. */ rejected: number } | { ok: false; because: 'not-ours' | 'newer' }

/** Reads an exported file. Every record is checked, because the file comes from outside the app. */
export function readProgressFile(text: string): ProgressFile {
  let file: { app?: unknown; format?: unknown; evidence?: unknown } | null
  try {
    file = JSON.parse(text.replace(/^﻿/, ''))
  } catch {
    return { ok: false, because: 'not-ours' }
  }
  if (file?.app !== APP || typeof file.format !== 'number') return { ok: false, because: 'not-ours' }
  if (file.format > FORMAT) return { ok: false, because: 'newer' }
  if (!Array.isArray(file.evidence)) return { ok: false, because: 'not-ours' }
  const evidence = file.evidence.map((record) => parseEvidence(record)).filter((record) => record !== null)
  return { ok: true, evidence, rejected: file.evidence.length - evidence.length }
}
