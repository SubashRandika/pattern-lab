import { useEffect, useId, useRef } from 'react'
import { useReducedMotion } from 'motion/react'
import * as m from 'motion/react-m'
import type { Frame, FrameNode } from './frame'
import { boxOf, curveOf, nodeSize, pathOf, pointOn, viewBoxOf } from './layout'
import type { NodeStatus, Scene, SceneEdge } from './scene-schema'

const statusWords: Record<NodeStatus, string> = { idle: '', active: 'active', rendering: 'runs', skipped: 'skipped' }
const statusColors: Record<NodeStatus, string> = { idle: 'var(--viz-edge)', active: 'var(--viz-state)', rendering: 'var(--viz-active)', skipped: 'var(--viz-edge)' }
const statusText: Record<NodeStatus, string> = { idle: '', active: 'var(--violet-text)', rendering: 'var(--accent)', skipped: 'var(--text-2)' }

/** Each kind of line has its own dashes, so colour is never the only difference. */
const dashes: Record<SceneEdge['kind'], string | undefined> = { renders: undefined, props: '16 5', context: '8 4 1 4 1 4', calls: '5 4', returns: '10 4 1 4', event: '1 5' }
const edgeWords: Record<SceneEdge['kind'], string> = { renders: 'Contains', props: 'Passes a prop', context: 'Shares through context', calls: 'Calls', returns: 'Returns', event: 'Event' }

const curveSamples = Array.from({ length: 13 }, (_, i) => i / 12)

type Motion = { run: number; seconds: number }

function Edge({ scene, edge, active, order, motion, arrows }: { scene: Scene; edge: SceneEdge; active: boolean; order: number; motion: Motion; arrows: string }) {
  const still = useReducedMotion()
  const curve = curveOf(scene, edge.id)
  const path = pathOf(curve)
  const points = curveSamples.map((t) => pointOn(curve, t))
  const transition = { duration: motion.seconds, delay: order * motion.seconds * 0.2, ease: 'easeInOut' } as const
  return (
    <g>
      <path d={path} fill="none" stroke={active && still ? 'var(--viz-active)' : 'var(--viz-edge)'} strokeWidth={active && still ? 3 : 1.5} strokeDasharray={dashes[edge.kind]} strokeLinecap="round" markerEnd={`url(#${arrows}-${active ? 'on' : 'off'})`} opacity={active ? 1 : 0.65} />
      {active && !still && (
        <g key={motion.run}>
          <m.path d={path} fill="none" stroke="var(--viz-active)" strokeWidth={2.5} strokeLinecap="round" initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }} transition={transition} />
          <m.circle r={5} fill="var(--viz-active)" initial={{ cx: points[0]!.x, cy: points[0]!.y, opacity: 0 }} animate={{ cx: points.map((p) => p.x), cy: points.map((p) => p.y), opacity: [0, 1, 1, 0] }} transition={transition} />
        </g>
      )}
    </g>
  )
}

function Node({ node, selected, onSelect, motion }: { node: FrameNode; selected: boolean; onSelect: () => void; motion: Motion }) {
  const still = useReducedMotion()
  const { x, y } = boxOf(node)
  const { width, height } = nodeSize
  const word = statusWords[node.status]
  const skipped = node.status === 'skipped'
  return (
    // The spaces between the texts keep the words apart in the button's spoken name.
    <g role="button" tabIndex={0} aria-pressed={selected} className="cursor-pointer" opacity={skipped ? 0.75 : 1}
      onClick={onSelect}
      onKeyDown={(event) => {
        if (event.key !== 'Enter' && event.key !== ' ') return
        event.preventDefault()
        onSelect()
      }}>
      {node.status === 'rendering' && !still && (
        <m.rect key={motion.run} x={x} y={y} width={width} height={height} rx={12} fill="none" stroke="var(--viz-active)" initial={{ strokeWidth: 2, opacity: 0.8 }} animate={{ strokeWidth: 16, opacity: 0 }} transition={{ duration: motion.seconds }} />
      )}
      <rect x={x} y={y} width={width} height={height} rx={node.kind === 'function' ? height / 2 : 12} fill="var(--viz-node)" stroke={selected ? 'var(--focus)' : statusColors[node.status]} strokeWidth={selected || node.status === 'rendering' || node.status === 'active' ? 2.5 : 1.25} strokeDasharray={skipped ? '4 4' : undefined} className="transition-[stroke]" />
      <text x={x + width / 2} y={y + 24} textAnchor="middle" fontFamily="var(--font-mono)" fontSize={13} fontWeight={600} fill="var(--text)">{node.label}</text>{' '}
      <text x={x + width / 2} y={y + 42} textAnchor="middle" fontSize={12} fill={node.value ? 'var(--text)' : 'var(--text-2)'}>{node.value ?? node.kind}</text>{' '}
      {word && (
        <g>
          <rect x={x + width - 62} y={y - 10} width={56} height={18} rx={9} fill="var(--surface)" stroke={statusColors[node.status]} />
          <text x={x + width - 34} y={y + 3} textAnchor="middle" fontSize={11} fill={statusText[node.status]}>{word}</text>
        </g>
      )}
    </g>
  )
}

type Props = { scene: Scene; frame: Frame; selected: string | null; onSelect: (id: string) => void; motion: Motion }

export function SceneCanvas({ scene, frame, selected, onSelect, motion }: Props) {
  const arrows = useId()
  const box = viewBoxOf(scene)
  const flow = [...frame.active]
  const scroller = useRef<HTMLDivElement>(null)

  // On narrow screens the diagram scrolls sideways: bring the parts this step is about into view.
  useEffect(() => {
    const busy = frame.nodes.filter((n) => n.status === 'active' || n.status === 'rendering')
    const element = scroller.current
    if (!element || busy.length === 0) return
    const [left, , width] = viewBoxOf(scene)
    const middle = busy.reduce((sum, n) => sum + boxOf(n).x + nodeSize.width / 2, 0) / busy.length
    element.scrollLeft = ((middle - left) / width) * element.scrollWidth - element.clientWidth / 2
  }, [scene, frame.nodes])

  const kinds = [...new Set(scene.edges.map((e) => e.kind))]
  return (
    <>
      <p className="mb-2 text-xs text-fg-2 sm:hidden">Swipe sideways to see the whole diagram.</p>
      <div ref={scroller} className="overflow-x-auto">
        <svg viewBox={box.join(' ')} role="group" aria-label="Diagram. Select a part to read about it." className="mx-auto w-full" style={{ minWidth: Math.min(box[2], 620), maxWidth: box[2] }}>
          <defs>
            {[['off', 'var(--viz-edge)'], ['on', 'var(--viz-active)']].map(([id, color]) => (
              <marker key={id} id={`${arrows}-${id}`} viewBox="0 0 8 8" refX={1} refY={4} markerWidth={8} markerHeight={8} markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill={color} /></marker>
            ))}
          </defs>
          {scene.edges.map((e) => <Edge key={e.id} scene={scene} edge={e} active={frame.active.has(e.id)} order={flow.indexOf(e.id)} motion={motion} arrows={arrows} />)}
          {frame.nodes.map((n) => <Node key={n.id} node={n} selected={n.id === selected} onSelect={() => onSelect(n.id)} motion={motion} />)}
        </svg>
      </div>
      <ul aria-label="What the lines mean" className="mt-3 flex flex-wrap justify-center gap-x-5 gap-y-1 text-xs text-fg-2">
        {kinds.map((kind) => (
          <li key={kind} className="flex items-center gap-2">
            <svg aria-hidden width={46} height={8}><line x1={1} y1={4} x2={45} y2={4} stroke="var(--viz-edge)" strokeWidth={2} strokeDasharray={dashes[kind]} strokeLinecap="round" /></svg>{edgeWords[kind]}
          </li>
        ))}
      </ul>
    </>
  )
}
