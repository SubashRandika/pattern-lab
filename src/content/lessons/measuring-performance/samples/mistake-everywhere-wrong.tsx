import { Profiler, type ProfilerOnRenderCallback } from 'react'

const log: ProfilerOnRenderCallback = (id, phase, ms) => console.log(`${id}: ${ms.toFixed(1)} ms`)

export function Header() {
  return (
    <header>
      <Profiler id="Logo" onRender={log}><strong>Shop</strong></Profiler>
      <Profiler id="Menu" onRender={log}><nav>Lamps · Chairs</nav></Profiler>
      <Profiler id="Search" onRender={log}><input aria-label="Search" /></Profiler>
      <Profiler id="Basket" onRender={log}><span>Basket: 0</span></Profiler>
    </header>
  )
}
