import { useState } from 'react'

type Tab = 'About' | 'Rules' | 'Prizes'
const tabs: Tab[] = ['About', 'Rules', 'Prizes']

export function FestivalTabs() {
  const [tab, setTab] = useState<Tab>('About')
  return tabs.map((t) => <button key={t} aria-pressed={t === tab} onClick={() => setTab(t)}>{t}</button>)
}
