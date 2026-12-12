import { useState } from 'react'

type Settings = { vegan: boolean }

const Vegan = ({ settings }: { settings: Settings }) => (
  <button onClick={() => { settings.vegan = !settings.vegan }}>Vegan</button>
)

export function Page() {
  const [settings] = useState<Settings>({ vegan: false })
  return <><Vegan settings={settings} /><p>{settings.vegan ? 'Only vegan recipes' : 'All recipes'}</p></>
}
