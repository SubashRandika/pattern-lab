import type { Evidence } from '@/engines/progress/evidence'
import { streak, studyDays } from '@/engines/progress/study'
import { addDays, today, weekday } from '@/lib/day'

/** The learner's streak, and which of the last seven days they studied. */
export function StreakWeek({ evidence }: { evidence: readonly Evidence[] }) {
  const now = today()
  const { current, longest, today: studiedToday } = streak(evidence, now)
  const studied = new Set(studyDays(evidence))
  return (
    <div>
      <p className="text-lg font-bold">{current === 0 ? 'No streak at the moment' : `${current} ${current === 1 ? 'day' : 'days'} in a row`}</p>
      <ol aria-label="The last seven days" className="my-3 grid max-w-xs grid-cols-7 gap-1">
        {Array.from({ length: 7 }, (_, i) => addDays(now, i - 6)).map((day) => (
          <li key={day} className="text-center text-sm text-fg-2">
            <span aria-hidden className={`meaningful mb-1 block h-6 border-2 ${studied.has(day) ? 'border-accent bg-accent' : 'border-line'}`} />
            {weekday(day)}<span className="sr-only">: {studied.has(day) ? 'studied' : 'no study'}</span>
          </li>
        ))}
      </ol>
      <p className="text-fg-2">
        {current === 0 ? 'Complete a section, take an assessment or try a challenge to start one.' : studiedToday ? 'You have studied today.' : 'Study today to keep it going.'}
        {longest > current && ` Your longest is ${longest} ${longest === 1 ? 'day' : 'days'}.`}
      </p>
    </div>
  )
}
