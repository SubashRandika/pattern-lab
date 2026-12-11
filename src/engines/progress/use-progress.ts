'use client'
import { useSyncExternalStore } from 'react'
import { createIndexedDbRepository } from './repository'
import { createProgressStore, loadingSnapshot } from './store'

const store = createProgressStore(createIndexedDbRepository)

export const recordEvidence = store.record

export function useProgress() {
  return useSyncExternalStore(store.subscribe, store.getSnapshot, () => loadingSnapshot)
}
