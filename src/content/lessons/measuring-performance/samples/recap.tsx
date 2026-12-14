import { Profiler, useState, type ProfilerOnRenderCallback } from 'react'

const log: ProfilerOnRenderCallback = (id, phase, actualDuration) => {
  console.log(`${id} ${phase}: ${actualDuration.toFixed(1)} ms`)
}

export function Page() {
  const [text, setText] = useState('')
  return (
    <>
      <input aria-label="Search" value={text} onChange={(e) => setText(e.target.value)} />
      <Profiler id="Results" onRender={log}>
        <p>Results for “{text}”</p>
      </Profiler>
    </>
  )
}
