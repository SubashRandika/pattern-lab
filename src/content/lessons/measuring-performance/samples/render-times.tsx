import { Profiler, type ProfilerOnRenderCallback, type ReactNode } from 'react'

export type Measurement = { id: string; phase: 'mount' | 'update' | 'nested-update'; ms: number }

/** Collects every commit of the part inside it, without changing what it shows. */
export function Measured({ id, into, children }: { id: string; into: Measurement[]; children: ReactNode }) {
  const record: ProfilerOnRenderCallback = (id, phase, actualDuration) => {
    into.push({ id, phase, ms: actualDuration })
  }
  return <Profiler id={id} onRender={record}>{children}</Profiler>
}

/** The middle value. Unlike the average, one slow outlier does not move it much. */
export function median(values: number[]): number {
  const sorted = [...values].sort((a, b) => a - b)
  const middle = Math.floor(sorted.length / 2)
  return sorted.length % 2 ? sorted[middle]! : ((sorted[middle - 1] ?? 0) + (sorted[middle] ?? 0)) / 2
}
