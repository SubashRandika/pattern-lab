import { Activity, useState, useTransition } from 'react'
import { matches } from './match-data'
import { loadMatch } from './loads'
import { Part } from './part'
import { Commentary, Lineups, Score, Statistics } from './parts'

type Tab = 'commentary' | 'statistics'

export function MatchCentre() {
  const [match, setMatch] = useState(() => loadMatch('m1'))
  const [tab, setTab] = useState<Tab>('commentary')
  const [isPending, startTransition] = useTransition()

  return (
    <>
      <nav aria-label="Matches" aria-busy={isPending}>
        {matches.map((m) => <button key={m.id} onClick={() => startTransition(() => setMatch(loadMatch(m.id)))}>{m.title}</button>)}
      </nav>
      <Part name="match">
        <Score score={match.score} />
        <Lineups lineups={match.lineups} />
        <button aria-pressed={tab === 'commentary'} onClick={() => setTab('commentary')}>Commentary</button>
        <button aria-pressed={tab === 'statistics'} onClick={() => setTab('statistics')}>Statistics</button>
        <Activity mode={tab === 'commentary' ? 'visible' : 'hidden'}>
          <Part key={`commentary-${match.id}`} name="commentary"><Commentary comments={match.commentary} /></Part>
        </Activity>
        <Activity mode={tab === 'statistics' ? 'visible' : 'hidden'}>
          <Part key={`statistics-${match.id}`} name="statistics"><Statistics stats={match.stats} /></Part>
        </Activity>
      </Part>
    </>
  )
}
