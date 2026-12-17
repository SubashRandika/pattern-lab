const classes = ['Economy', 'Business', 'First']

export function TravelClass({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <label>Class{' '}
      <select value={value} onChange={(event) => onChange(event.target.value)}>
        {classes.map((name) => <option key={name}>{name}</option>)}
      </select>
    </label>
  )
}
