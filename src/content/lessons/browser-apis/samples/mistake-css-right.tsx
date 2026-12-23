const css = `
.facts { container-type: inline-size; }
.facts ul { display: grid; grid-template-columns: 1fr; }
@container (min-width: 400px) { .facts ul { grid-template-columns: 1fr 1fr; } }
`

/** Facts beside the text: two columns when there is room. */
export function FactBox({ facts }: { facts: string[] }) {
  return (
    <aside className="facts">
      <style>{css}</style>
      <ul>{facts.map((fact) => <li key={fact}>{fact}</li>)}</ul>
    </aside>
  )
}
