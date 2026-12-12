import { z } from 'zod'
import { shapes } from '@/lib/shapes'

const text = z.string().trim().min(1)
const line = z.number().int().positive()

export const nodeKinds = ['component', 'element', 'state', 'context', 'function'] as const
export const edgeKinds = ['renders', 'props', 'context', 'calls', 'returns', 'event'] as const

/** A visualization described as data. ScenePlayer draws it. */
export const sceneSchema = z.object({
  /** `at` is a column and row; fractions are allowed. `about` is shown when the learner selects the node. A node with no `shape` is a plain box. */
  nodes: z.array(z.object({ id: text, kind: z.enum(nodeKinds), label: text, at: z.tuple([z.number(), z.number()]), about: text, shape: z.enum(shapes).optional() })).min(2),
  edges: z.array(z.object({ id: text, from: text, to: text, kind: z.enum(edgeKinds) })),
  steps: z.array(z.object({
    id: text, title: text, caption: text,
    /** A status lasts for this step only. A value stays until a later step changes it. */
    set: z.record(z.string(), z.object({ status: z.enum(['active', 'rendering', 'skipped']).optional(), value: z.string().optional() })).optional(),
    /** Edges that carry something during this step. */
    flow: z.array(text).optional(),
    code: z.object({ sample: text, lines: z.tuple([line, line]) }).optional(),
    /** Components and functions React runs in this step, in order. A test must compare this with real React. */
    runs: z.array(text).min(1).optional(),
  })).min(2),
})

export type Scene = z.infer<typeof sceneSchema>
export type SceneNode = Scene['nodes'][number]
export type SceneEdge = Scene['edges'][number]
export type SceneStep = Scene['steps'][number]
export type NodeStatus = NonNullable<NonNullable<SceneStep['set']>[string]['status']> | 'idle'
