import { contentSchema, type Block, type Lesson, type Topic } from './schema'

/** Returns a sample's source, or null when the file does not exist. */
export type ReadSample = (lessonId: string, file: string) => string | null

function repeats(values: string[]): string[] {
  const seen = new Set<string>()
  const repeated = new Set<string>()
  for (const value of values) (seen.has(value) ? repeated : seen).add(value)
  return [...repeated].map((value) => `"${value}" is used more than once`)
}

const blockSamples = (blocks: Block[]) =>
  blocks.flatMap((b) => (b.type === 'code' ? [b.sample] : b.type === 'compare' ? [b.before, b.after] : []))

function sampleFiles(l: Lesson): string[] {
  return [
    ...blockSamples([...l.discover, ...l.concept, ...l.challenge.explanation]),
    ...l.scene.steps.flatMap((s) => s.code?.sample ?? []),
    ...l.implementation.map((i) => i.sample),
    ...l.playground.files,
    ...l.applications.flatMap((a) => a.sample ?? []),
    ...l.mistakes.flatMap((m) => [m.wrong, m.right]),
    ...l.assessment.flatMap((q) => ('sample' in q ? q.sample : [])),
    ...l.challenge.starter, ...l.challenge.solution, l.challenge.spec,
  ]
}

function lessonErrors(l: Lesson, topic: Topic | undefined, read: ReadSample): string[] {
  const errors: string[] = []
  if (!topic) errors.push(`"${l.id}" has no topic`)

  const nodes = new Set(l.scene.nodes.map((n) => n.id))
  const edges = new Set(l.scene.edges.map((e) => e.id))
  for (const e of l.scene.edges) for (const end of [e.from, e.to]) if (!nodes.has(end)) errors.push(`edge "${e.id}" points at "${end}", which is not a node`)
  for (const s of l.scene.steps) {
    for (const id of Object.keys(s.set ?? {})) if (!nodes.has(id)) errors.push(`step "${s.id}" changes "${id}", which is not a node`)
    for (const id of s.flow ?? []) if (!edges.has(id)) errors.push(`step "${s.id}" uses "${id}", which is not an edge`)
  }
  for (const list of [l.scene.nodes, l.scene.edges, l.scene.steps, l.assessment]) errors.push(...repeats(list.map((x) => x.id)))

  for (const q of l.assessment) {
    if ('options' in q && q.options.filter((o) => o.correct).length !== 1) errors.push(`question ${q.id} must have exactly one correct option`)
    if (topic && q.objective >= topic.objectives.length) errors.push(`question ${q.id} tests an objective the topic does not list`)
  }

  const source = new Map([...new Set(sampleFiles(l))].map((file) => [file, read(l.id, file)]))
  for (const [file, code] of source) if (code === null) errors.push(`sample ${file} does not exist`)
  const mustHaveLine = (file: string, line: number, where: string) => {
    const count = source.get(file)?.split('\n').length
    if (count !== undefined && line > count) errors.push(`${where} points at line ${line} of ${file}, which has ${count}`)
  }
  for (const q of l.assessment) if (q.kind === 'spot-bug') mustHaveLine(q.sample, q.line, `question ${q.id}`)
  for (const i of l.implementation) for (const n of i.notes) mustHaveLine(i.sample, n.lines[1], `a note in "${i.title}"`)
  for (const s of l.scene.steps) if (s.code) mustHaveLine(s.code.sample, s.code.lines[1], `step "${s.id}"`)

  return errors.map((e) => `lesson ${l.id}: ${e}`)
}

/** Every problem with the content, in words. Empty when there are none. */
export function validateContent(input: unknown, read: ReadSample): string[] {
  const parsed = contentSchema.safeParse(input)
  if (!parsed.success) return parsed.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`)
  const { topics, paths, lessons } = parsed.data
  const byId = new Map(topics.map((t) => [t.id, t]))
  return [
    ...repeats(topics.map((t) => t.id)),
    ...repeats(topics.map((t) => t.slug)),
    ...repeats(topics.flatMap((t) => [t.title, ...t.aliases]).map((name) => name.toLowerCase())),
    ...repeats(paths.map((p) => p.id)),
    ...repeats(paths.map((p) => p.slug)),
    ...repeats(lessons.map((l) => l.id)),
    ...topics.flatMap((t) => t.related.filter((id) => !byId.has(id)).map((id) => `topic ${t.id}: related topic "${id}" does not exist`)),
    ...paths.flatMap((p) => p.lessons.filter((id) => !byId.has(id)).map((id) => `path ${p.id}: lesson "${id}" does not exist`)),
    ...lessons.flatMap((l) => lessonErrors(l, byId.get(l.id), read)),
  ]
}
