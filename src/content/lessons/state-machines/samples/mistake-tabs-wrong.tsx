import { useReducer } from 'react'

type Tab = 'About' | 'Rules' | 'Prizes'
const tabs: Tab[] = ['About', 'Rules', 'Prizes']

const machine: Record<Tab, Record<Tab, Tab>> = {
  About: { About: 'About', Rules: 'Rules', Prizes: 'Prizes' },
  Rules: { About: 'About', Rules: 'Rules', Prizes: 'Prizes' },
  Prizes: { About: 'About', Rules: 'Rules', Prizes: 'Prizes' },
}

export function FestivalTabs() {
  const [tab, open] = useReducer((now: Tab, to: Tab) => machine[now][to], 'About')
  return tabs.map((t) => <button key={t} aria-pressed={t === tab} onClick={() => open(t)}>{t}</button>)
}
