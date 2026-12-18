import { useState, useTransition } from 'react'
import { drawSlowly } from './photos'

function AlbumCover({ n }: { n: number }) {
  drawSlowly()
  return <li>Album {n}</li>
}

function Panel({ tab }: { tab: string }) {
  if (tab === 'Posts') return <p>3 posts this week</p>
  if (tab === 'Albums') return <ul>{Array.from({ length: 40 }, (_, i) => <AlbumCover key={i} n={i + 1} />)}</ul>
  return <p>Ana, Tom and 4 others</p>
}

export function ProfileTabs() {
  const [tab, setTab] = useState('Posts')
  const [wanted, setWanted] = useState('Posts')
  const [isPending, startTransition] = useTransition()

  function open(name: string) {
    setWanted(name)
    startTransition(() => setTab(name))
  }

  return (
    <>
      <div role="tablist">
        {['Posts', 'Albums', 'Friends'].map((name) => (
          <button key={name} role="tab" aria-selected={tab === name} onClick={() => open(name)}>
            {name}{isPending && wanted === name ? '…' : ''}
          </button>
        ))}
      </div>
      <div role="tabpanel"><Panel tab={tab} /></div>
    </>
  )
}
