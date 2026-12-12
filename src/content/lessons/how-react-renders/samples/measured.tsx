import { Profiler, type ProfilerOnRenderCallback } from 'react'
import { Page } from './page-no-props'

type Report = (line: string) => void

export function Measured({ report }: { report: Report }) {
  const rendered: ProfilerOnRenderCallback = (id, phase, actualDuration) => {
    report(`${id}, ${phase}: ${Math.round(actualDuration)} ms`)
  }
  return <Profiler id="Page" onRender={rendered}><Page /></Profiler>
}
