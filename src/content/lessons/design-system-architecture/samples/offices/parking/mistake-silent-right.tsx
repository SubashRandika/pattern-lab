// offices/parking/fine-page.tsx
import { DateField, Notice } from '../../system'

type Props = { day: string; setDay: (day: string) => void }

export function FinePage({ day, setDay }: Props) {
  return (
    <form>
      <DateField label="Day of the fine" value={day} onValueChange={setDay} />
      <Notice>Pay within 14 days.</Notice>
    </form>
  )
}
