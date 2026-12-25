import { DateField, OldDateField } from '../../system'

const border = '1px solid #c0a060'

export function WeddingPage({ save }: { save: (day: string) => void }) {
  return (
    <form style={{ border }}>
      <DateField label="Your day" value="" onValueChange={save} />
      <a href="/rooms" style={{ color: 'gold' }}>See our rooms</a>
      <OldDateField text="Second choice" date="" setDate={save} />
    </form>
  )
}
