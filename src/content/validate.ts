import type { Scene } from '@/engines/viz/scene-schema'
import { allSections, coreSections, type SectionId } from '@/lib/sections'
import type { Cast } from '@/lib/shapes'
import { contentSchema, type Block, type Guide, type Lesson, type Topic } from './schema'

/** Returns a sample's source, or null when the file does not exist. The owner is a lesson or a guide. */
export type ReadSample = (ownerId: string, file: string) => string | null

function repeats(values: string[]): string[] {
  const seen = new Set<string>()
  const repeated = new Set<string>()
  for (const value of values) (seen.has(value) ? repeated : seen).add(value)
  return [...repeated].map((value) => `"${value}" is used more than once`)
}

const fileName = (sample: string) => sample.split('/').at(-1)!

const blockSamples = (blocks: Block[]) =>
  blocks.flatMap((b) => (b.type === 'code' ? [b.sample] : b.type === 'compare' ? [b.before, b.after] : b.type === 'evolution' ? b.steps.map((s) => s.sample) : []))

function sampleFiles(l: Lesson): string[] {
  return [
    l.recap.sample,
    ...blockSamples([...l.discover, ...l.concept, ...(l.challenge?.explanation ?? [])]),
    ...l.implementation.map((i) => i.sample),
    ...(l.playground?.files ?? []),
    ...(l.applications ?? []).flatMap((a) => a.sample ?? []),
    ...l.mistakes.flatMap((m) => [m.wrong, m.right]),
    ...l.assessment.flatMap((q) => ('sample' in q ? q.sample : [])),
    ...(l.challenge ? [...l.challenge.starter, ...l.challenge.solution, l.challenge.spec] : []),
  ]
}

function sceneErrors(scene: Scene, read: (file: string) => string | null): string[] {
  const errors: string[] = []
  const nodes = new Set(scene.nodes.map((n) => n.id))
  const edges = new Set(scene.edges.map((e) => e.id))
  for (const e of scene.edges) for (const end of [e.from, e.to]) if (!nodes.has(end)) errors.push(`edge "${e.id}" points at "${end}", which is not a node`)
  for (const s of scene.steps) {
    for (const id of Object.keys(s.set ?? {})) if (!nodes.has(id)) errors.push(`step "${s.id}" changes "${id}", which is not a node`)
    for (const id of s.flow ?? []) if (!edges.has(id)) errors.push(`step "${s.id}" uses "${id}", which is not an edge`)
    if (!s.code) continue
    const { sample, lines: [from, to] } = s.code
    const count = read(sample)?.split('\n').length
    if (count === undefined) errors.push(`step "${s.id}" uses sample ${sample}, which does not exist`)
    else if (from > to) errors.push(`step "${s.id}" highlights line ${from} to ${to}, which runs backwards`)
    else if (to > count) errors.push(`step "${s.id}" highlights line ${to} of ${sample}, which has ${count}`)
  }
  for (const list of [scene.nodes, scene.edges, scene.steps]) errors.push(...repeats(list.map((x) => x.id)))
  return errors
}

function castErrors(cast: Cast, scene: Scene | undefined): string[] {
  return [
    ...repeats(Object.values(cast).flat()),
    ...(scene?.nodes ?? []).flatMap((n) => {
      if (!n.shape) return []
      const names = cast[n.shape]
      if (!names) return [`node "${n.id}" is a ${n.shape}, which is not in the cast`]
      return names.includes(n.label) ? [] : [`node "${n.id}" is a ${n.shape}, but the cast has no ${n.shape} called "${n.label}"`]
    }),
  ]
}

/** The sections a lesson has content for. */
const written = (l: Lesson): SectionId[] => {
  const optional: Partial<Record<SectionId, unknown>> = { visualize: l.scene, playground: l.playground, applications: l.applications, challenge: l.challenge }
  return allSections.filter((id) => coreSections.includes(id) || optional[id] !== undefined)
}

/** What the topic promises must be what the lesson has, in the usual order. */
function sectionErrors(topic: Topic, has: SectionId[]): string[] {
  const errors = [
    ...has.filter((id) => !topic.sections.includes(id)).map((id) => `the topic does not list the section "${id}"`),
    ...topic.sections.filter((id) => !has.includes(id)).map((id) => `the topic lists the section "${id}", which the lesson does not have`),
  ]
  return errors.length > 0 || topic.sections.join() === has.join() ? errors : [`the topic's sections must be in this order, each once: ${has.join(', ')}`]
}

function lessonErrors(l: Lesson, topic: Topic | undefined, read: ReadSample): string[] {
  const errors: string[] = []
  if (!topic) errors.push(`"${l.id}" has no topic`)
  else errors.push(...sectionErrors(topic, written(l)))

  errors.push(...castErrors(l.cast, l.scene), ...(l.scene ? sceneErrors(l.scene, (file) => read(l.id, file)) : []), ...repeats(l.assessment.map((q) => q.id)))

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
  if (l.challenge) {
    if (topic && l.challenge.objective >= topic.objectives.length) errors.push('the challenge proves an objective the topic does not list')
    const starters = l.challenge.starter.map(fileName)
    errors.push(...repeats(starters))
    // The learner replaces the first solution file, and the preview shows App from app.tsx.
    for (const needed of [fileName(l.challenge.solution[0]!), 'app.tsx']) if (!starters.includes(needed)) errors.push(`the challenge's starter files have no ${needed}`)
  }
  if (l.playground) {
    const { entry, component } = l.playground
    const code = source.get(entry)
    if (code && !new RegExp(`export (function|const|class) ${component}\\b`).test(code)) errors.push(`playground entry ${entry} does not export ${component}`)
  }
  for (const q of l.assessment) if (q.kind === 'spot-bug') mustHaveLine(q.sample, q.line, `question ${q.id}`)
  for (const i of l.implementation) for (const n of i.notes) mustHaveLine(i.sample, n.lines[1], `a note in "${i.title}"`)

  return errors.map((e) => `lesson ${l.id}: ${e}`)
}

/** Every question must be reachable, every way through must end, and each approach must be an answer somewhere. */
function decisionErrors(guide: Guide): string[] {
  const errors: string[] = []
  const questions = new Map(guide.decide.map((q) => [q.id, q]))
  const seen = new Set<string>()
  const follow = (id: string, before: string[]) => {
    const question = questions.get(id)
    if (!question) return void errors.push(`question "${before.at(-1)}" leads to "${id}", which does not exist`)
    if (before.includes(id)) return void errors.push(`the questions go round in circles at "${id}"`)
    if (seen.has(id)) return
    for (const a of question.answers) if ('to' in a) follow(a.to, [...before, id])
    seen.add(id)
  }
  follow(guide.decide[0]!.id, [])
  for (const id of questions.keys()) if (!seen.has(id) && errors.length === 0) errors.push(`no answer leads to the question "${id}"`)
  const names = guide.approaches.map((a) => a.name)
  const chosen = guide.decide.flatMap((q) => q.answers).flatMap((a) => ('approaches' in a ? a.approaches : []))
  for (const name of new Set(chosen)) if (!names.includes(name)) errors.push(`an answer chooses "${name}", which is not an approach`)
  for (const name of names) if (!chosen.includes(name)) errors.push(`no answer chooses "${name}"`)
  return errors
}

function guideErrors(g: Guide, topics: ReadonlyMap<string, Topic>, read: ReadSample): string[] {
  const lessons = g.approaches.flatMap((a) => a.lesson ?? [])
  const samples = [...blockSamples([...g.scenario, ...g.recommendation]), ...g.approaches.map((a) => a.sample)]
  const errors = [
    ...repeats(Object.values(g.cast).flat()), ...repeats(g.approaches.map((a) => a.name)), ...repeats(g.decide.map((q) => q.id)),
    ...(lessons.length === 0 ? ['no approach names the lesson that teaches it'] : []),
    ...lessons.filter((id) => !topics.has(id)).map((id) => `lesson "${id}" does not exist`),
    ...g.differences.filter((d) => d.values.length !== g.approaches.length).map((d) => `the difference "${d.about}" must have one value for each approach`),
    ...[...new Set(samples)].filter((file) => read(g.id, file) === null).map((file) => `sample ${file} does not exist`),
    ...decisionErrors(g),
  ]
  return errors.map((e) => `guide ${g.id}: ${e}`)
}

/** Every problem with the content, in words. Empty when there are none. */
export function validateContent(input: unknown, read: ReadSample): string[] {
  const parsed = contentSchema.safeParse(input)
  if (!parsed.success) return parsed.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`)
  const { topics, paths, lessons, guides } = parsed.data
  const byId = new Map(topics.map((t) => [t.id, t]))
  return [
    ...repeats(topics.map((t) => t.id)),
    ...repeats(topics.map((t) => t.slug)),
    ...repeats(topics.flatMap((t) => [t.title, ...t.aliases]).map((name) => name.toLowerCase())),
    ...repeats(paths.map((p) => p.id)),
    ...repeats(paths.map((p) => p.slug)),
    // Lessons and guides share one set of ids, because code is looked up by them.
    ...repeats([...lessons, ...guides].map((x) => x.id)),
    ...repeats(guides.map((g) => g.slug)),
    ...topics.filter((t) => t.secondary.includes(t.classification)).map((t) => `topic ${t.id}: "${t.classification}" is both the main and a secondary classification`),
    ...topics.flatMap((t) => t.related.filter((id) => !byId.has(id)).map((id) => `topic ${t.id}: related topic "${id}" does not exist`)),
    ...paths.flatMap((p) => p.lessons.filter((id) => !byId.has(id)).map((id) => `path ${p.id}: lesson "${id}" does not exist`)),
    ...lessons.flatMap((l) => lessonErrors(l, byId.get(l.id), read)),
    ...guides.flatMap((g) => guideErrors(g, byId, read)),
  ]
}
