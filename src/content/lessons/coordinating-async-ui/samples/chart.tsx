import type { Stats } from './match-data'

/** The statistics chart. Here a few lines of text; in a real page, a large charting library. */
export function PossessionChart({ stats }: { stats: Stats }) {
  return (
    <figure>
      <p>Possession {stats.possession[0]}% – {stats.possession[1]}%</p>
      <p>Shots {stats.shots[0]} – {stats.shots[1]}</p>
    </figure>
  )
}
