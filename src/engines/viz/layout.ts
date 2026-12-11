import type { Scene, SceneNode } from './scene-schema'

export type Point = { x: number; y: number }
/** A cubic curve: start, two control points, end. */
export type Curve = readonly [Point, Point, Point, Point]

export const nodeSize = { width: 140, height: 56 }
const cell = { width: 164, height: 112 }
/** Room around the picture. The top also holds status labels. */
const margin = 28
const parallelGap = 26
const arrowLength = 7

const centre = (n: SceneNode): Point => ({ x: n.at[0] * cell.width, y: n.at[1] * cell.height })

/** The top left corner of a node. */
export function boxOf(n: SceneNode): Point {
  const { x, y } = centre(n)
  return { x: x - nodeSize.width / 2, y: y - nodeSize.height / 2 }
}

export function viewBoxOf(scene: Scene): [x: number, y: number, width: number, height: number] {
  const boxes = scene.nodes.map(boxOf)
  const x = Math.min(...boxes.map((b) => b.x)) - margin
  const y = Math.min(...boxes.map((b) => b.y)) - margin
  const right = Math.max(...boxes.map((b) => b.x)) + nodeSize.width + margin
  const bottom = Math.max(...boxes.map((b) => b.y)) + nodeSize.height + margin
  return [x, y, right - x, bottom - y]
}

export function curveOf(scene: Scene, edgeId: string): Curve {
  const edge = scene.edges.find((e) => e.id === edgeId)
  const from = scene.nodes.find((n) => n.id === edge?.from)
  const to = scene.nodes.find((n) => n.id === edge?.to)
  if (!edge || !from || !to) throw new Error(`The scene has no complete edge "${edgeId}"`)

  // Edges joining the same two nodes sit side by side.
  const parallel = scene.edges.filter((e) => [e.from, e.to].sort().join() === [edge.from, edge.to].sort().join())
  const shift = (parallel.indexOf(edge) - (parallel.length - 1) / 2) * parallelGap
  const a = centre(from)
  const b = centre(to)

  if (Math.abs(a.y - b.y) >= nodeSize.height) {
    const way = Math.sign(b.y - a.y)
    const start = { x: a.x + shift, y: a.y + (way * nodeSize.height) / 2 }
    const end = { x: b.x + shift, y: b.y - way * (nodeSize.height / 2 + arrowLength) }
    const middle = (start.y + end.y) / 2
    return [start, { x: start.x, y: middle }, { x: end.x, y: middle }, end]
  }
  const way = Math.sign(b.x - a.x)
  const start = { x: a.x + (way * nodeSize.width) / 2, y: a.y + shift }
  const end = { x: b.x - way * (nodeSize.width / 2 + arrowLength), y: b.y + shift }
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
