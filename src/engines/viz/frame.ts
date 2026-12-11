import type { NodeStatus, Scene, SceneNode, SceneStep } from './scene-schema'

export type FrameNode = SceneNode & { status: NodeStatus; value: string | undefined }
export type Frame = { step: SceneStep; nodes: FrameNode[]; active: ReadonlySet<string> }

/** Everything on screen at one step. It depends only on the step, so any step can be shown directly. */
export function frameAt(scene: Scene, index: number): Frame {
  const step = scene.steps[index]
  if (!step) throw new Error(`The scene has no step ${index}`)
  const values = new Map<string, string>()
  for (const past of scene.steps.slice(0, index + 1))
    for (const [id, change] of Object.entries(past.set ?? {})) if (change.value !== undefined) values.set(id, change.value)
  return {
    step,
    nodes: scene.nodes.map((n) => ({ ...n, status: step.set?.[n.id]?.status ?? 'idle', value: values.get(n.id) })),
    active: new Set(step.flow),
  }
}
