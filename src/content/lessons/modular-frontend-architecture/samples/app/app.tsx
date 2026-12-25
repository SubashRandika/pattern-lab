import { modules } from './modules'

export function App({ path }: { path: string }) {
  const Page = modules.find((one) => one.path === path)?.Page
  return (
    <>
      <nav>
        {modules.map(({ path, label }) => <a key={path} href={path}>{label}</a>)}
      </nav>
      {Page ? <Page /> : <p>There is no page at {path}.</p>}
    </>
  )
}
