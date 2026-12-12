import { useState } from 'react'
import { Details, List, Newsletter } from './page-3-parts'

export function Page() {
  const [chosen, setChosen] = useState('')
  const [text, setText] = useState('')
  const [email, setEmail] = useState('')
  const [large, setLarge] = useState(false)

  return (
    <>
      <List chosen={chosen} setChosen={setChosen} text={text} setText={setText} />
      <Details chosen={chosen} large={large} setLarge={setLarge} />
      <Newsletter email={email} setEmail={setEmail} />
    </>
  )
}
