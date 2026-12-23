import { use } from 'react'
import { getHuts } from './huts'
import { LanguageContext } from './language'

export function Heading() {
  const language = use(LanguageContext)
  return <h1>{language === 'de' ? 'Alle Hütten' : 'All huts'}</h1>
}

export default async function HutsPage() {
  const huts = await getHuts()
  return (
    <main>
      <Heading />
      <p>{huts.length}</p>
    </main>
  )
}
