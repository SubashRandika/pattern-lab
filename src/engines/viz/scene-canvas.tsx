import { Fragment, useEffect, useId, useRef, type CSSProperties } from 'react'
import { useReducedMotion } from 'motion/react'
import * as m from 'motion/react-m'
import type { Frame, FrameNode } from './frame'
import { boxOf, centreOf, curveOf, pathOf, pointOn, sizeOf, viewBoxOf } from './layout'
import type { NodeStatus, Scene, SceneEdge } from './scene-schema'

const statusWords: Record<NodeStatus, string> = { idle: '', active: 'active', rendering: 'runs', skipped: 'skipped' }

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
      <path d={path} fill="none" stroke={active && still ? 'var(--text)' : 'var(--control)'} strokeWidth={active && still ? 4 : 1.75} strokeDasharray={dashes[edge.kind]} strokeLinecap="round" markerEnd={`url(#${arrows}-${active ? 'on' : 'off'})`} />
      {active && !still && (
        <g key={motion.run}>
          <m.path d={path} fill="none" stroke="var(--text)" strokeWidth={4} strokeLinecap="round" initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }} transition={transition} />
          <m.circle r={5} fill="var(--text)" initial={{ cx: points[0]!.x, cy: points[0]!.y, opacity: 0 }} animate={{ cx: points.map((p) => p.x), cy: points.map((p) => p.y), opacity: [0, 1, 1, 0] }} transition={transition} />
        </g>
      )}
    </g>
  )
}

/** Filled: React runs it. Thick outline: it takes part. Dotted: skipped. Thin outline: not involved. */
function Outline({ node }: { node: FrameNode }) {
  const { x, y } = centreOf(node)
  const { width, height } = sizeOf(node)
  const look = {
    fill: node.status === 'rendering' ? 'var(--shape)' : 'var(--surface)',
    stroke: 'var(--shape-line)',
    strokeWidth: node.status === 'active' ? 8 : 3,
    strokeDasharray: node.status === 'skipped' ? '3 7' : undefined,
    strokeLinejoin: 'round' as const,
  }
  if (node.shape === 'circle' || node.shape === 'ring') return <ellipse cx={x} cy={y} rx={width / 2} ry={height / 2} {...look} />
  if (node.shape === 'triangle') return <path d={`M${x} ${y - height / 2}L${x + width / 2} ${y + height / 2}H${x - width / 2}z`} {...look} />
  return <rect x={x - width / 2} y={y - height / 2} width={width} height={height} {...look} />
}

/** Short lines, so a value fits inside its shape. */
function valueLines(node: FrameNode): string[] {
  if (node.status === 'skipped') return ['skipped']
  if (!node.value) return []
  return node.shape === 'square' || node.shape === 'circle' || node.shape === 'ring' ? node.value.split(/(?<=[:,]) /) : [node.value]
}

function Node({ node, selected, onSelect }: { node: FrameNode; selected: boolean; onSelect: () => void }) {
  const { x, y } = centreOf(node)
  const { width, height } = sizeOf(node)
  const box = boxOf(node)
  const lines = valueLines(node)
  // Centred in the shape. A triangle is widest at the bottom, so its words sit there.
  const top = node.shape === 'triangle' ? y + (lines.length ? 34 : 44) : y + 6 - lines.length * 9
  const ink = node.status === 'rendering' ? 'var(--on-shape)' : 'var(--text)'
  return (
    <g role="button" tabIndex={0} aria-pressed={selected} aria-label={node.status === 'skipped' ? `${node.label} skipped` : `${node.label} ${node.value ?? node.kind} ${statusWords[node.status]}`.trim()} data-shape={node.shape}
      className="diagram-part cursor-pointer" style={node.shape ? undefined : { '--shape': 'var(--control)', '--shape-line': 'var(--control)', '--on-shape': 'var(--bg)' } as CSSProperties}
      onClick={onSelect}
      onKeyDown={(event) => {
        if (event.key !== 'Enter' && event.key !== ' ') return
        event.preventDefault()
        onSelect()
      }}>
      <Outline node={node} />
      {selected && <rect x={box.x - 9} y={box.y - 9} width={width + 18} height={height + 18} fill="none" stroke="var(--text)" strokeWidth={1.5} />}
      <text x={x} y={top} textAnchor="middle" fontSize={node.shape === 'triangle' || node.shape === 'ring' ? 16 : 17} fontWeight={800} fill={ink}>{node.label}</text>
      {/* The spaces keep the lines apart when the visible words are compared with the spoken name. */}
      {lines.map((line, i) => <Fragment key={i}>{' '}<text x={x} y={top + 18 * (i + 1)} textAnchor="middle" fontSize={15} fontWeight={600} fill={ink}>{line}</text></Fragment>)}
    </g>
  )
}

const looks = [
  { word: 'React runs it', look: { fill: 'var(--text)', stroke: 'var(--text)', strokeWidth: 2 } },
  { word: 'Takes part', look: { fill: 'none', stroke: 'var(--text)', strokeWidth: 4 } },
  { word: 'Skipped', look: { fill: 'none', stroke: 'var(--text)', strokeWidth: 1.5, strokeDasharray: '1.5 3' } },
]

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
    const middle = busy.reduce((sum, n) => sum + centreOf(n).x, 0) / busy.length
    element.scrollLeft = ((middle - left) / width) * element.scrollWidth - element.clientWidth / 2
  }, [scene, frame.nodes])

  const kinds = [...new Set(scene.edges.map((e) => e.kind))]
  return (
    <>
      <p className="mb-2 text-sm text-fg-2 sm:hidden">Swipe sideways to see the whole diagram.</p>
      <div ref={scroller} className="min-h-0 flex-1 overflow-x-auto xl:overflow-hidden">
        <svg viewBox={box.join(' ')} role="group" aria-label="Diagram. Select a part to read about it." className="mx-auto w-full min-w-[30rem] xl:h-full xl:min-w-0" style={{ maxWidth: box[2] * 1.15 }}>
          <defs>
            {[['off', 'var(--control)'], ['on', 'var(--text)']].map(([id, color]) => (
              <marker key={id} id={`${arrows}-${id}`} viewBox="0 0 8 8" refX={1} refY={4} markerWidth={11} markerHeight={11} markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill={color} /></marker>
            ))}
          </defs>
          {scene.edges.map((e) => <Edge key={e.id} scene={scene} edge={e} active={frame.active.has(e.id)} order={flow.indexOf(e.id)} motion={motion} arrows={arrows} />)}
          {frame.nodes.map((n) => <Node key={n.id} node={n} selected={n.id === selected} onSelect={() => onSelect(n.id)} />)}
        </svg>
      </div>
      <ul aria-label="What the diagram means" className="mt-3 flex flex-wrap justify-center gap-x-5 gap-y-1 text-sm text-fg-2">
        {looks.map(({ word, look }) => <li key={word} className="flex items-center gap-2"><svg aria-hidden width={24} height={14}><rect x={2} y={2} width={20} height={10} {...look} /></svg>{word}</li>)}
        {kinds.map((kind) => <li key={kind} className="flex items-center gap-2"><svg aria-hidden width={40} height={8}><line x1={1} y1={4} x2={39} y2={4} stroke="var(--control)" strokeWidth={2} strokeDasharray={dashes[kind]} strokeLinecap="round" /></svg>{edgeWords[kind]}</li>)}
      </ul>
    </>
  )
}
