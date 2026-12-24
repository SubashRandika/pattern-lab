import { useEffect, useState } from 'react'

type Props = { loadSoup: () => Promise<string> }

export function SoupOfTheDay({ loadSoup }: Props) {
  const [soup, setSoup] = useState('')

  useEffect(() => {
    // If it fails, the next one is only ten minutes away.
    const ask = () => loadSoup().then(setSoup, () => {})
    ask()
    const timer = setInterval(ask, 600_000)
    return () => clearInterval(timer)
  }, [loadSoup])

  return <p>Soup of the day: {soup}</p>
}
