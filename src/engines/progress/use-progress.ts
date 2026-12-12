'use client'
import { useSyncExternalStore } from 'react'
import type { EvidenceInput } from './evidence'
import { localPending } from './pending'
import { createIndexedDbRepository } from './repository'
import { createProgressStore, loadingSnapshot } from './store'

/** Connects the tabs that have PatternLab open, so each sees what the others save. */
const tabs = typeof window !== 'undefined' && 'BroadcastChannel' in window ? new BroadcastChannel('pl-progress') : null
const store = createProgressStore(createIndexedDbRepository, undefined, () => tabs?.postMessage('saved'), localPending)
tabs?.addEventListener('message', () => void store.refresh())

export const mergeEvidence = store.merge

let asked = false
/** Saves what the learner did. From the first real work on, it also asks the browser not to clear it when space is low. */
export async function recordEvidence(input: EvidenceInput) {
  await store.record(input)
  if (asked || input.type === 'section-opened') return
  asked = true
  void navigator.storage?.persist?.().catch(() => false)
}

export function useProgress() {
  return useSyncExternalStore(store.subscribe, store.getSnapshot, () => loadingSnapshot)
}
