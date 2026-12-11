import 'server-only'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { paths } from './paths'
import type { Lesson } from './schema'
import { topics } from './topics'
import { validateContent } from './validate'

/** Full lessons. The first three are written in Phase 5. */
const lessons: Lesson[] = []

function readSample(lessonId: string, file: string): string | null {
  try {
    return readFileSync(join(/* turbopackIgnore: true */ process.cwd(), 'src/content/lessons', lessonId, 'samples', file), 'utf8')
  } catch {
    return null
  }
}

// Every page imports this file, so a mistake in any lesson stops the build.
const problems = validateContent({ topics, paths, lessons }, readSample)
if (problems.length > 0) throw new Error(`Lesson content has ${problems.length} problem(s):\n- ${problems.join('\n- ')}`)

export { paths, topics }
