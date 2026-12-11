import { expect, test } from 'vitest'
import { lesson as compoundComponents } from '@/content/lessons/compound-components/lesson'
import { lesson as renderProps } from '@/content/lessons/render-props/lesson'
import { lesson as stateReducer } from '@/content/lessons/state-reducer/lesson'
import { boxOf, curveOf, nodeSize, pointOn } from '@/engines/viz/layout'

const scenes = Object.fromEntries([compoundComponents, renderProps, stateReducer].map((l) => [l.id, l.scene]))

test.each(Object.entries(scenes))('%s: no node overlaps another, and no line crosses a node', (_, scene) => {
  const boxes = scene.nodes.map((n) => ({ id: n.id, ...boxOf(n) }))
  const problems: string[] = []
  for (const [i, a] of boxes.entries()) for (const b of boxes.slice(i + 1))
    if (Math.abs(a.x - b.x) < nodeSize.width && Math.abs(a.y - b.y) < nodeSize.height) problems.push(`${a.id} overlaps ${b.id}`)
  for (const edge of scene.edges) {
    const curve = curveOf(scene, edge.id)
    for (const box of boxes.filter((b) => b.id !== edge.from && b.id !== edge.to)) {
      const hit = Array.from({ length: 41 }, (_, i) => pointOn(curve, i / 40)).some((p) => p.x > box.x && p.x < box.x + nodeSize.width && p.y > box.y && p.y < box.y + nodeSize.height)
      if (hit) problems.push(`${edge.id} crosses ${box.id}`)
    }
  }
  expect(problems).toEqual([])
})
