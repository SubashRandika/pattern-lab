import { expect, test } from 'vitest'
import { fixtureScene } from '@/test/scene-fixture'
import { boxOf, curveOf, nodeSize, pointOn, viewBoxOf } from './layout'

const ends = (id: string) => { const c = curveOf(fixtureScene, id); return { start: pointOn(c, 0), end: pointOn(c, 1) } }

test('an edge to a lower node leaves the bottom and arrives at the top', () => {
  const [a, b] = fixtureScene.nodes.map(boxOf)
  const { start, end } = ends('ab')
  expect(start.y).toBe(a!.y + nodeSize.height)
  expect(end.y).toBeLessThan(b!.y)
})
test('an edge to a higher node goes up', () => expect(ends('ba').start.y).toBeGreaterThan(ends('ba').end.y))
test('an edge along a row runs sideways', () => expect(ends('bc').start.y).toBe(ends('bc').end.y))
test('two edges between the same nodes do not overlap', () => expect(ends('ab').start.x).not.toBe(ends('ba').end.x))
test('the picture has room for every node', () => {
  const [x, y, width, height] = viewBoxOf(fixtureScene)
  for (const box of fixtureScene.nodes.map(boxOf)) {
    expect(box.x).toBeGreaterThan(x)
    expect(box.y).toBeGreaterThan(y)
    expect(box.x + nodeSize.width).toBeLessThan(x + width)
    expect(box.y + nodeSize.height).toBeLessThan(y + height)
  }
})
