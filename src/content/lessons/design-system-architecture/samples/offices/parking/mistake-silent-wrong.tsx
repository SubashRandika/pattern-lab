// offices/parking/fine-page.tsx: the rules report nothing
type Props = { kind: string; day: string; setDay: (day: string) => void }

export function FinePage({ kind, day, setDay }: Props) {
  return (
    <form>
      <input type={kind} value={day}
        onChange={(e) => setDay(e.target.value)} />
      <p style={{ color: 'rgb(163 60 0)' }}>Pay within 14 days.</p>
    </form>
  )
}
