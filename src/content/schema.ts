import { z } from 'zod'
import { sceneSchema } from '@/engines/viz/scene-schema'
import { shapes } from '@/lib/shapes'

// Lesson contracts. Zod runs during builds and tests only; nothing here reaches the browser.

const text = z.string().trim().min(1)
const slug = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'must be lowercase words joined by hyphens')
/** A file name inside the lesson's samples folder. */
const sample = z.string().regex(/^[\w./-]+\.tsx?$/, 'must be a .ts or .tsx file')
const lines = z.tuple([z.number().int().positive(), z.number().int().positive()])

const size = z.number()
/** A pattern's picture. */
const figure = z.array(z.union([
  z.object({ shape: z.enum(shapes), box: z.tuple([size, size, size, size]), cut: z.boolean().optional() }),
  z.object({ arrow: z.tuple([size, size, size, size]) }),
])).min(1)

export const topicSchema = z.object({
  id: slug, slug, title: text, summary: text,
  /** The whole idea in a sentence or two, with the parts' names in backticks. */
  pitch: text,
  figure,
  aliases: z.array(text),
  category: z.enum(['composition', 'communication', 'state', 'architecture', 'advanced', 'performance', 'scale']),
  classification: z.enum(['design-pattern', 'component-pattern', 'react-api', 'state-technique', 'performance-practice', 'architecture']),
  difficulty: z.enum(['beginner', 'intermediate', 'advanced', 'expert']),
  minutes: z.number().int().positive(),
  prerequisites: z.array(text), objectives: z.array(text).min(1), related: z.array(slug),
})

export const pathSchema = z.object({ id: slug, slug, title: text, summary: text, prerequisites: z.array(text), objectives: z.array(text).min(1), lessons: z.array(slug).min(1) })

const block = z.discriminatedUnion('type', [
  z.object({ type: z.literal('heading'), text }),
  z.object({ type: z.literal('prose'), text }),
  z.object({ type: z.literal('callout'), title: text, text }),
  z.object({ type: z.literal('list'), items: z.array(text).min(1) }),
  z.object({ type: z.literal('table'), head: z.array(text).min(1), rows: z.array(z.array(z.string())).min(1) }),
  z.object({ type: z.literal('code'), sample, marks: lines.optional() }),
  z.object({ type: z.literal('compare'), before: sample, after: sample, caption: text }),
  /** Code that changes as requests arrive. */
  z.object({ type: z.literal('evolution'), steps: z.array(z.object({ label: text, note: text, sample, marks: lines.optional() })).min(2) }),
])
const blocks = z.array(block).min(1)

const options = z.array(z.object({ text, correct: z.boolean(), because: text })).min(2)
const ask = { id: text, prompt: text, objective: z.number().int().nonnegative() }
const question = z.discriminatedUnion('kind', [
  z.object({ ...ask, kind: z.literal('single'), options }),
  z.object({ ...ask, kind: z.literal('identify'), options }),
  z.object({ ...ask, kind: z.literal('scenario'), options }),
  z.object({ ...ask, kind: z.literal('predict'), sample, options }),
  z.object({ ...ask, kind: z.literal('boolean'), answer: z.boolean(), because: text }),
  z.object({ ...ask, kind: z.literal('spot-bug'), sample, line: z.number().int().positive(), because: text }),
])

export const lessonSchema = z.object({
  id: slug,
  /** The parts this lesson talks about: each shape, and the names it stands for. */
  cast: z.partialRecord(z.enum(shapes), z.array(text).min(1)),
  discover: blocks, concept: blocks,
  scene: sceneSchema,
  implementation: z.array(z.object({
    stage: z.enum(['basic', 'improved', 'recommended', 'typescript', 'real-world']), title: text, sample,
    notes: z.array(z.object({ lines, text })),
  })).min(1),
  playground: z.object({ files: z.array(sample).min(1), entry: sample, component: z.string().regex(/^[A-Z]\w*$/, 'must be a component name'), tryThis: z.array(text).min(1) })
    .refine((p) => p.files.includes(p.entry), { message: 'entry must be one of the files', path: ['entry'] }),
  applications: z.array(z.object({ title: text, why: text, sample: sample.optional() })).min(1),
  mistakes: z.array(z.object({
    title: text,
    kind: z.enum(['implementation', 'assumption', 'overengineering', 'performance', 'accessibility', 'maintainability']),
    wrong: sample, right: sample, why: text,
  })).min(1),
  assessment: z.array(question).min(6)
    .refine((list) => new Set(list.map((q) => q.kind)).size >= 4, 'needs at least 4 question formats'),
  challenge: z.object({
    title: text, kind: z.enum(['build', 'fix', 'refactor']),
    /** The topic objective it proves, counted from 0. */
    objective: z.number().int().nonnegative(),
    brief: text, instructions: z.array(text).min(1), hints: z.array(text).min(3),
    starter: z.array(sample).min(1), solution: z.array(sample).min(1), spec: sample, explanation: blocks,
  }),
  references: z.array(z.object({ title: text, url: z.url({ protocol: /^https$/ }) })).min(1),
})

export const contentSchema = z.object({ topics: z.array(topicSchema), paths: z.array(pathSchema), lessons: z.array(lessonSchema) })

export type Topic = z.infer<typeof topicSchema>
export type LearningPath = z.infer<typeof pathSchema>
export type Lesson = z.infer<typeof lessonSchema>
export type Block = z.infer<typeof block>
export type Question = z.infer<typeof question>
export type Content = z.infer<typeof contentSchema>
