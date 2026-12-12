export function Greeting({ name }: { name: string | null }) {
  if (name === null) return <a href="/login">Log in</a>
  return <p>Hello, {name}</p>
}
