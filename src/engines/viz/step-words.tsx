import { Inline } from '@/components/ui/inline'
import type { Cast } from '@/lib/shapes'
import type { Scene } from './scene-schema'

/** Room for the longest step, so the buttons below do not move. */
export const wordsSpace = 'min-h-64 xl:min-h-72'

/** What happens in one step, in words. Kept apart from the player so that a page can show it before the player loads. */
export function StepWords({ scene, step, cast }: { scene: Scene; step: number; cast?: Cast | undefined }) {
  const { title, caption, runs } = scene.steps[step]!
  return (
    <>
      <p className="text-fg-2">Step {step + 1} of {scene.steps.length}</p>
      <h3 className="mb-3 mt-1 text-3xl">{title}</h3>
      <p className="text-lg leading-7"><Inline text={caption} cast={cast} /></p>
      {runs && <p className="mt-3 text-fg-2">Code that ran: {runs.join(', ')}</p>}
    </>
  )
}
