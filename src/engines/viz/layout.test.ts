import { expect, test } from 'vitest'
import { fixtureScene } from '@/test/scene-fixture'
import { boxOf, curveOf, pointOn, sizeOf, viewBoxOf } from './layout'

const ends = (id: string) => { const c = curveOf(fixtureScene, id); return { start: pointOn(c, 0), end: pointOn(c, 1) } }

test('an edge to a lower node leaves the bottom and arrives at the top', () => {
  const [a, b] = fixtureScene.nodes.map(boxOf)
  const { start, end } = ends('ab')
  expect(start.y).toBe(a!.y + sizeOf(fixtureScene.nodes[0]!).height)
  expect(end.y).toBeLessThan(b!.y)
})
test('an edge to a higher node goes up', () => expect(ends('ba').start.y).toBeGreaterThan(ends('ba').end.y))
test('an edge along a row runs sideways', () => expect(ends('bc').start.y).toBe(ends('bc').end.y))
test('two edges between the same nodes do not overlap', () => expect(ends('ab').start.x).not.toBe(ends('ba').end.x))
test('the picture has room for every node', () => {
  const [x, y, width, height] = viewBoxOf(fixtureScene)
  for (const box of fixtureScene.nodes.map((n) => ({ ...boxOf(n), ...sizeOf(n) }))) {
    expect(box.x).toBeGreaterThan(x)
    expect(box.y).toBeGreaterThan(y)
    expect(box.x + box.width).toBeLessThan(x + width)
    expect(box.y + box.height).toBeLessThan(y + height)
  }
})
test('a line meets the outline of a shape, wherever it lands', () => {
  const at = (shape: 'circle' | 'triangle') => {
    const scene = { ...fixtureScene, nodes: fixtureScene.nodes.map((n) => (n.id === 'b' ? { ...n, shape } : n)) }
    const box = boxOf(scene.nodes[1]!)
    return pointOn(curveOf(scene, 'ab'), 1).y - box.y
  }
  // Two lines share this pair, so each lands 13 to the side of the top, where the outline is lower.
  expect(at('circle')).toBeCloseTo(65 - Math.sqrt(65 ** 2 - 13 ** 2) - 9)
  expect(at('triangle')).toBeCloseTo((13 * 130) / 95 - 9)
})
