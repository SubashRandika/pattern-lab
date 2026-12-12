export function Temperature({ degrees }: { degrees: number | null }) {
  return <p>{degrees ? `${degrees} °C` : 'Not measured'}</p>
}
