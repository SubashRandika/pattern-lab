import { z } from 'zod'
import { sceneSchema } from '@/engines/viz/scene-schema'
import { isDay } from '@/lib/day'
import { allSections } from '@/lib/sections'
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

const classification = z.enum(['design-pattern', 'component-pattern', 'logic-reuse', 'state-technique', 'react-api', 'rendering-technique', 'performance-practice', 'architecture', 'engineering-practice'])
const day = z.string().refine(isDay, 'must be a day, such as 2026-12-31')

export const topicSchema = z.object({
  id: slug, slug, title: text, summary: text,
  /** The whole idea in a sentence or two, with the parts' names in backticks. */
  pitch: text,
  figure,
  aliases: z.array(text),
  category: z.enum(['composition', 'communication', 'state', 'apis', 'async', 'server', 'performance', 'forms', 'architecture', 'design-systems', 'testing', 'legacy']),
  classification,
  /** Other classifications that also fit. */
  secondary: z.array(classification).max(2),
  /** Whether to use it in new code. The lesson itself says when a situational one is right. */
  standing: z.enum(['recommended', 'situational', 'legacy']),
  /** What provides it, and since which version when that is newer than React 18. */
  source: z.object({ from: z.enum(['react', 'react-dom', 'next', 'browser', 'library']), since: text.optional() }),
  /** When the lesson was last checked against the installed React and Next.js. */
  reviewed: day,
  /** The sections the lesson has, in order. All nine make it a full lesson. */
  sections: z.array(z.enum(allSections)),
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
  /** One screen for someone who learned this before. */
  recap: z.object({ idea: text, sample, use: z.array(text).min(1), avoid: z.array(text).min(1), remember: z.array(text).min(1) }),
  discover: blocks, concept: blocks,
  scene: sceneSchema.optional(),
  implementation: z.array(z.object({
    stage: z.enum(['basic', 'improved', 'recommended', 'typescript', 'real-world']), title: text, sample,
    notes: z.array(z.object({ lines, text })),
  })).min(1),
  playground: z.object({ files: z.array(sample).min(1), entry: sample, component: z.string().regex(/^[A-Z]\w*$/, 'must be a component name'), tryThis: z.array(text).min(1) })
    .refine((p) => p.files.includes(p.entry), { message: 'entry must be one of the files', path: ['entry'] }).optional(),
  applications: z.array(z.object({ title: text, why: text, sample: sample.optional() })).min(1).optional(),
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
  }).optional(),
  references: z.array(z.object({ title: text, url: z.url({ protocol: /^https$/ }) })).min(1),
})

/** An answer in a guide leads to another question, or to a choice. */
const answer = z.union([
  z.object({ text, to: text }),
  /** `approaches` names what to use: one, several together, or none of them. */
  z.object({ text, choose: text, because: text, approaches: z.array(text) }),
])

/** Helps the learner choose between approaches. It records no progress. */
export const guideSchema = z.object({
  id: slug, slug, title: text, summary: text, figure, reviewed: day,
  cast: z.partialRecord(z.enum(shapes), z.array(text).min(1)),
  scenario: blocks,
  approaches: z.array(z.object({ name: text, solves: text, sample, marks: lines.optional(), limits: z.array(text).min(1), /** The lesson that teaches it. */ lesson: slug.optional() })).min(2).max(3),
  /** One value for each approach, in the same order. */
  differences: z.array(z.object({ about: text, values: z.array(text) })).min(3),
  /** Questions that lead to a choice. The first one starts. */
  decide: z.array(z.object({ id: text, ask: text, answers: z.array(answer).min(2) })).min(1),
  recommendation: blocks,
  /** When the recommendation would be different. */
  unless: z.array(text).min(1),
  references: z.array(z.object({ title: text, url: z.url({ protocol: /^https$/ }) })).min(1),
})

export const contentSchema = z.object({ topics: z.array(topicSchema), paths: z.array(pathSchema), lessons: z.array(lessonSchema), guides: z.array(guideSchema) })

export type Topic = z.infer<typeof topicSchema>
export type LearningPath = z.infer<typeof pathSchema>
export type Lesson = z.infer<typeof lessonSchema>
export type Challenge = NonNullable<Lesson['challenge']>
export type Block = z.infer<typeof block>
export type Question = z.infer<typeof question>
export type Guide = z.infer<typeof guideSchema>
export type Content = z.infer<typeof contentSchema>
