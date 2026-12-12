import { Region } from '@/components/ui/display'
import type { Level } from '@/engines/progress/level'
import { rules } from '@/engines/progress/rules'

const meaning: Record<Level, string> = {
  'Not Started': 'You have not opened the lesson.',
  Exploring: 'You have opened a section.',
  Learning: `You have completed ${rules.sectionsForLearning} of the sections before the assessment.`,
  Practicing: 'You have taken the assessment, or passed at least one check in the challenge.',
  Proficient: `You have completed every section before the assessment and scored ${rules.passScore}% or more.`,
  Mastered: 'You are Proficient, and have passed every check of the challenge without the solution. Lessons with no challenge end at Proficient.',
}
const [first, second, third] = rules.revisionDays

/** The rules behind levels, revision and streaks, with the numbers the app uses. */
export function LevelGuide() {
  return (
    <section aria-labelledby="guide">
      <Region>
        <h2 id="guide" className="mb-4 text-2xl">How levels work</h2>
        <div className="grid gap-x-16 gap-y-6 lg:grid-cols-2">
          <dl className="grid gap-x-6 gap-y-2 sm:grid-cols-[7rem_minmax(0,1fr)]">
            {Object.entries(meaning).map(([level, text]) => <div key={level} className="contents"><dt className="font-bold">{level}</dt><dd className="mb-2 text-fg-2 sm:mb-0">{text}</dd></div>)}
          </dl>
          <div className="max-w-xl space-y-3 text-fg-2">
            <p>You have the highest level whose conditions you meet. A level never goes down.</p>
            <p>Once you have practised a pattern, revision is due {first}, then {second}, then {third} days after you last studied it. Questions you miss are due after {rules.revisionDaysAfterMistakes} days.</p>
            <p>A day counts towards your streak when you complete a section, take an assessment or have a challenge checked. Opening a page does not.</p>
          </div>
        </div>
      </Region>
    </section>
  )
}
