export function LogView({ lines }: { lines: string[] }) {
  return (
    <ol>
      {lines.map((line, i) => <li key={i}>{line}</li>)}
    </ol>
  )
}
