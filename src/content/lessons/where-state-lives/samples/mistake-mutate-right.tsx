import { useState } from 'react'

type Settings = { vegan: boolean }

const Vegan = ({ onToggle }: { onToggle: () => void }) => <button onClick={onToggle}>Vegan</button>

export function Page() {
  const [settings, setSettings] = useState<Settings>({ vegan: false })
  const toggle = () => setSettings((now) => ({ ...now, vegan: !now.vegan }))
  return <><Vegan onToggle={toggle} /><p>{settings.vegan ? 'Only vegan recipes' : 'All recipes'}</p></>
}
