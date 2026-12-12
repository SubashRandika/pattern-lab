import { useState, type Dispatch, type SetStateAction } from 'react'

type Page = { chosen: string; seen: string[] }

const Open = ({ name, setPage }: { name: string; setPage: Dispatch<SetStateAction<Page>> }) => (
  <button onClick={() => setPage((page) => ({ ...page, chosen: name }))}>{name}</button>
)

export function Recipes() {
  const [page, setPage] = useState<Page>({ chosen: '', seen: [] })
  return <><Open name="Soup" setPage={setPage} /><p>Seen: {page.seen.join(', ') || 'nothing'}</p></>
}
