export function Picker({ day, onChoose }: { day: string; onChoose: (day: string) => void }) {
  return ['Monday', 'Friday'].map((d) => <button key={d} aria-pressed={d === day} onClick={() => onChoose(d)}>{d}</button>)
}
