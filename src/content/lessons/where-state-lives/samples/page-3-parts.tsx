import { describe, recipes } from './recipe-data'

type ListProps = { chosen: string; setChosen: (name: string) => void; text: string; setText: (text: string) => void }

export function List({ chosen, setChosen, text, setText }: ListProps) {
  return (
    <>
      <input aria-label="Search recipes" value={text} onChange={(event) => setText(event.target.value)} />
      {recipes.filter((r) => r.name.includes(text)).map((r) => (
        <button key={r.name} aria-pressed={r.name === chosen} onClick={() => setChosen(r.name)}>{r.name}</button>
      ))}
    </>
  )
}

export function Details({ chosen, large, setLarge }: { chosen: string; large: boolean; setLarge: (large: boolean) => void }) {
  return <><p style={{ fontSize: large ? 24 : 16 }}>{describe(chosen)}</p><button onClick={() => setLarge(!large)}>Text size</button></>
}

export function Newsletter({ email, setEmail }: { email: string; setEmail: (email: string) => void }) {
  return <label>Email <input value={email} onChange={(event) => setEmail(event.target.value)} /></label>
}
