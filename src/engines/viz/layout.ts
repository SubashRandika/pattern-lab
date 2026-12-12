import type { Shape } from '@/lib/shapes'
import type { Scene, SceneNode } from './scene-schema'

export type Point = { x: number; y: number }
/** A cubic curve: start, two control points, end. */
export type Curve = readonly [Point, Point, Point, Point]
export type Size = { width: number; height: number }

const sizes: Record<Shape, Size> = {
  square: { width: 124, height: 124 },
  circle: { width: 130, height: 130 },
  triangle: { width: 190, height: 130 },
  bar: { width: 164, height: 60 },
  ring: { width: 126, height: 126 },
  frame: { width: 136, height: 60 },
}
/** A part with no shape is a plain box. */
const plain: Size = { width: 150, height: 60 }
const cell: Size = { width: 150, height: 160 }
/** Room around the picture, for thick outlines. */
const margin = 14
const parallelGap = 26
const arrowLength = 9

export const sizeOf = (n: SceneNode): Size => (n.shape ? sizes[n.shape] : plain)
export const centreOf = (n: SceneNode): Point => ({ x: n.at[0] * cell.width, y: n.at[1] * cell.height })

/** The top left corner of a node. */
export function boxOf(n: SceneNode): Point {
  const { x, y } = centreOf(n)
  const { width, height } = sizeOf(n)
  return { x: x - width / 2, y: y - height / 2 }
}

export function viewBoxOf(scene: Scene): [x: number, y: number, width: number, height: number] {
  const boxes = scene.nodes.map((n) => ({ ...boxOf(n), ...sizeOf(n) }))
  const x = Math.min(...boxes.map((b) => b.x)) - margin
  const y = Math.min(...boxes.map((b) => b.y)) - margin
  const right = Math.max(...boxes.map((b) => b.x + b.width)) + margin
  const bottom = Math.max(...boxes.map((b) => b.y + b.height)) + margin
  return [x, y, right - x, bottom - y]
}

/** How far from a node's centre its edge is, straight up or down, at `shift` to one side. */
function reach(n: SceneNode, way: number, shift: number): number {
  const { width, height } = sizeOf(n)
  if (n.shape === 'circle' || n.shape === 'ring') return Math.sqrt((height / 2) ** 2 - shift ** 2)
  if (n.shape === 'triangle' && way < 0) return height / 2 - (Math.abs(shift) * height) / (width / 2)
  return height / 2
}

export function curveOf(scene: Scene, edgeId: string): Curve {
  const edge = scene.edges.find((e) => e.id === edgeId)
  const from = scene.nodes.find((n) => n.id === edge?.from)
  const to = scene.nodes.find((n) => n.id === edge?.to)
  if (!edge || !from || !to) throw new Error(`The scene has no complete edge "${edgeId}"`)

  // Edges joining the same two nodes sit side by side.
  const parallel = scene.edges.filter((e) => [e.from, e.to].sort().join() === [edge.from, edge.to].sort().join())
  const shift = (parallel.indexOf(edge) - (parallel.length - 1) / 2) * parallelGap
  const a = centreOf(from)
  const b = centreOf(to)

  if (Math.abs(a.y - b.y) > (sizeOf(from).height + sizeOf(to).height) / 2) {
    const way = Math.sign(b.y - a.y)
    const start = { x: a.x + shift, y: a.y + way * reach(from, way, shift) }
    const end = { x: b.x + shift, y: b.y - way * (reach(to, -way, shift) + arrowLength) }
    const middle = (start.y + end.y) / 2
    return [start, { x: start.x, y: middle }, { x: end.x, y: middle }, end]
  }
  const way = Math.sign(b.x - a.x)
  const start = { x: a.x + (way * sizeOf(from).width) / 2, y: a.y + shift }
  const end = { x: b.x - way * (sizeOf(to).width / 2 + arrowLength), y: b.y + shift }
  const middle = (start.x + end.x) / 2
  return [start, { x: middle, y: start.y }, { x: middle, y: end.y }, end]
}

/** A point on the curve, where t runs from 0 to 1. */
export function pointOn([a, b, c, d]: Curve, t: number): Point {
  const u = 1 - t
  const at = (k: 'x' | 'y') => u ** 3 * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t ** 3 * d[k]
  return { x: at('x'), y: at('y') }
}

export const pathOf = ([a, b, c, d]: Curve) => `M${a.x} ${a.y} C${b.x} ${b.y} ${c.x} ${c.y} ${d.x} ${d.y}`
