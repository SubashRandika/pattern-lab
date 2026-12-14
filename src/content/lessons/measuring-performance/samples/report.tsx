import { Profiler, type ProfilerOnRenderCallback, type ReactNode } from 'react'

/** Decided once, when the page loads: one visit in a hundred is measured. */
const inSample = Math.random() < 0.01

const send: ProfilerOnRenderCallback = (id, phase, actualDuration) => {
  if (actualDuration > 50) navigator.sendBeacon('/api/slow-renders', JSON.stringify({ id, phase, ms: Math.round(actualDuration) }))
}

/** Sends slow renders from real visitors. Needs a build with profiling turned on. */
export function Reported({ id, children, measured = inSample }: { id: string; children: ReactNode; measured?: boolean }) {
  return measured ? <Profiler id={id} onRender={send}>{children}</Profiler> : children
}
