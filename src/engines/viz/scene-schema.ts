import { z } from 'zod'

const text = z.string().trim().min(1)

/** A visualization described as data. The player that draws it arrives in Phase 4. */
export const sceneSchema = z.object({
  nodes: z.array(z.object({
    id: text, kind: z.enum(['component', 'element', 'state', 'context', 'function']), label: text,
    at: z.tuple([z.number(), z.number()]), about: text,
  })).min(2),
  edges: z.array(z.object({ id: text, from: text, to: text, kind: z.enum(['renders', 'props', 'context', 'calls', 'event']) })),
  steps: z.array(z.object({
    id: text, title: text, caption: text,
    set: z.record(z.string(), z.object({ status: z.enum(['idle', 'active', 'rendering', 'skipped']).optional(), value: z.string().optional() })).optional(),
    flow: z.array(text).optional(),
    code: z.object({ sample: text, lines: z.tuple([z.number().int().positive(), z.number().int().positive()]) }).optional(),
    renders: z.array(text).optional(),
  })).min(1),
})
export type Scene = z.infer<typeof sceneSchema>
