import 'server-only'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { cache } from 'react'
import type { Scene } from '@/engines/viz/scene-schema'
import type { CodeLine } from '@/lib/code'
import type { Cast } from '@/lib/shapes'
import { annotate } from './annotate'
import { guides } from './guides'
import { highlight } from './highlight'
import { lessons } from './lessons'
import { paths } from './paths'
import type { Guide, LearningPath, Lesson, Topic } from './schema'
import { topics } from './topics'
import { validateContent } from './validate'

/** Always with Unix line endings. Git may write others on Windows, and the editor would then see unedited code as changed. */
function readSample(ownerId: string, file: string): string | null {
  const folder = guides.some((g) => g.id === ownerId) ? 'guides' : 'lessons'
  try {
    return readFileSync(join(/* turbopackIgnore: true */ process.cwd(), 'src/content', folder, ownerId, 'samples', file), 'utf8').replaceAll('\r\n', '\n')
  } catch {
    return null
  }
}

// Every page imports this file, so a mistake in any lesson or guide stops the build.
const problems = validateContent({ topics, paths, lessons, guides }, readSample)
if (problems.length > 0) throw new Error(`Lesson content has ${problems.length} problem(s):\n- ${problems.join('\n- ')}`)

export { guides, lessons, paths, topics }

/** The full lesson, or undefined when it is not written yet. */
export const lessonFor = (topicId: string): Lesson | undefined => lessons.find((l) => l.id === topicId)

/** The named parts of a lesson or guide, and the shape of each. */
export const castFor = (id: string): Cast => (lessonFor(id) ?? guides.find((g) => g.id === id))?.cast ?? {}

/** The guides that compare this lesson with something else. */
export const guidesAbout = (topicId: string): Guide[] => guides.filter((g) => g.approaches.some((a) => a.lesson === topicId))

export const sceneFor = (topicId: string): Scene | undefined => lessonFor(topicId)?.scene

/** A path's lessons, in order. Validation above guarantees they all exist. */
export const lessonsIn = (path: LearningPath): Topic[] => path.lessons.map((id) => topics.find((t) => t.id === id)!)

/** A sample's source, as written. */
export function sampleSource(topicId: string, file: string): string {
  const source = readSample(topicId, file)
  if (source === null) throw new Error(`${topicId} has no sample ${file}`)
  return source
}

/** A sample's source, coloured and ready to show. */
export const sampleCode = cache(async (ownerId: string, file: string): Promise<CodeLine[]> =>
  annotate(await highlight(sampleSource(ownerId, file).trimEnd()), castFor(ownerId)))

/** Every sample a visualization shows, by file name. */
export async function sceneCode(topicId: string): Promise<Record<string, CodeLine[]>> {
  const files = new Set(sceneFor(topicId)?.steps.flatMap((s) => s.code?.sample ?? []))
  return Object.fromEntries(await Promise.all([...files].map(async (file) => [file, await sampleCode(topicId, file)] as const)))
}

/** The objective each question tests, by lesson id and question id. */
export const questionGoals: Record<string, Record<string, string>> = Object.fromEntries(lessons.map((lesson) => {
  const { objectives } = topics.find((t) => t.id === lesson.id)!
  return [lesson.id, Object.fromEntries(lesson.assessment.map((q) => [q.id, objectives[q.objective]!]))]
}))
