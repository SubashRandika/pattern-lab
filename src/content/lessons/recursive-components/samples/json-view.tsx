type Json = string | number | boolean | null | Json[] | { [key: string]: Json }

export function JsonView({ value }: { value: Json }) {
  if (value === null || typeof value !== 'object') return <code>{JSON.stringify(value)}</code>
  return (
    <ul>
      {Object.entries(value).map(([key, inner]) => <li key={key}>{key}: <JsonView value={inner} /></li>)}
    </ul>
  )
}

export function App() {
  return <JsonView value={{ name: 'Ada', languages: ['English', 'French'], address: { city: 'London', flat: null } }} />
}
