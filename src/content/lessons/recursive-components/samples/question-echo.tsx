export function Echo({ n }: { n: number }) {
  if (n === 0) return null
  return <>{n} <Echo n={n - 1} /> {n} </>
}

export const App = () => <p><Echo n={3} /></p>
