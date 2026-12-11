const nodes = [
  { x: 170, y: 14, label: 'App', on: false }, { x: 170, y: 94, label: 'Tabs', on: true },
  { x: 40, y: 174, label: 'Tabs.List', on: false }, { x: 300, y: 174, label: 'Tabs.Panel', on: true }, { x: 40, y: 254, label: 'Tabs.Tab', on: true },
]
const edges = [[0, 1], [1, 2], [1, 3], [2, 4]] as const

export function ComponentTree() {
  return (
    <svg viewBox="0 0 460 312" className="mx-auto w-full max-w-lg" role="img" aria-label="Component tree. App renders Tabs. Tabs renders Tabs.List and Tabs.Panel. Tabs.List contains Tabs.Tab. Tabs, Tab and Panel re-render when the selection changes; App and List do not.">
      {edges.map(([a, b]) => <path key={`${a}${b}`} d={`M${nodes[a]!.x + 60} ${nodes[a]!.y + 44} C ${nodes[a]!.x + 60} ${nodes[a]!.y + 66}, ${nodes[b]!.x + 60} ${nodes[b]!.y - 22}, ${nodes[b]!.x + 60} ${nodes[b]!.y}`} fill="none" stroke="var(--viz-edge)" strokeWidth="1.5" />)}
      {nodes.map((n) => (
        <g key={n.label}>
          <rect x={n.x} y={n.y} width="120" height="44" rx="10" fill="var(--viz-node)" stroke={n.on ? 'var(--viz-active)' : 'var(--viz-edge)'} strokeWidth={n.on ? 2 : 1.25} strokeDasharray={n.on ? undefined : '4 4'} />
          <text x={n.x + 60} y={n.y + 27} textAnchor="middle" fontFamily="var(--font-mono)" fontSize="13" fill="var(--text)">{n.label}</text>
        </g>
      ))}
    </svg>
  )
}
