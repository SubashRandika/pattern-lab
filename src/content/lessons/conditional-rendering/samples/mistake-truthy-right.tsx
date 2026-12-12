export function Temperature({ degrees }: { degrees: number | null }) {
  return <p>{degrees === null ? 'Not measured' : `${degrees} °C`}</p>
}
