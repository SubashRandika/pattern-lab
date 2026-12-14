import { lazy, Suspense, useState } from 'react'

/** Each panel of the settings is its own piece of code, loaded the first time it is opened. */
const panels = {
  Profile: lazy(() => import('./profile-panel')),
  Billing: lazy(() => import('./billing-panel')),
}

type Name = keyof typeof panels

export function Settings() {
  const [open, setOpen] = useState<Name>('Profile')
  const Panel = panels[open]
  return (
    <>
      <nav>{(Object.keys(panels) as Name[]).map((name) => <button key={name} aria-pressed={name === open} onClick={() => setOpen(name)}>{name}</button>)}</nav>
      <Suspense fallback={<p role="status">Loading {open}…</p>}>
        <Panel />
      </Suspense>
    </>
  )
}
