import { useScores } from './use-scores'

export function ScoreSheet({ players }: { players: string[] }) {
  const { totalOf, score, undo, canUndo } = useScores()
  return (
    <section>
      {players.map((player) => (
        <form key={player} action={(form) => score(player, Number(form.get('points')))}>
          <p>{player}: {totalOf(player)}</p>
          <label>Points for {player} <input name="points" /></label>
          <button>Add for {player}</button>
        </form>
      ))}
      <button disabled={!canUndo} onClick={undo}>Undo</button>
    </section>
  )
}
