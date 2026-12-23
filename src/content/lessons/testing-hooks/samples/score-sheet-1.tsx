import { useState } from 'react'

type Score = { player: string; points: number }

export function ScoreSheet({ players }: { players: string[] }) {
  const [scores, setScores] = useState<Score[]>([])

  function add(form: FormData, player: string) {
    let points = Number(form.get('points'))
    if (points >= 50) points += 10
    setScores([...scores, { player, points }])
  }

  return (
    <section>
      {players.map((player) => {
        const own = scores.filter((s) => s.player === player)
        return (
          <form key={player} action={(form) => add(form, player)}>
            <p>{player}: {own.reduce((sum, s) => sum + s.points, 0)}</p>
            <label>Points for {player} <input name="points" /></label>
            <button>Add for {player}</button>
          </form>
        )
      })}
      <button disabled={scores.length === 0} onClick={() => setScores(scores.slice(0, -1))}>Undo</button>
    </section>
  )
}
