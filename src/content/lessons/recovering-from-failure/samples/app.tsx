import { useState } from 'react'
import { server } from './bikes'
import { StationPage } from './station-page'

const codes = { '1001': 'Riverside Docks', '1002': 'Market Square', '1003': 'Old Mill (closed)' }

export function App() {
  const [code, setCode] = useState('1001')
  return (
    <>
      <nav aria-label="Stations">
        {Object.entries(codes).map(([c, name]) => <button key={c} onClick={() => setCode(c)}>{name}</button>)}
      </nav>
      <StationPage key={code} code={code} />
      <aside aria-label="The server">
        <button onClick={() => (server.busyFor = 2)}>Busy for 2 requests</button>{' '}
        <button onClick={() => (server.busyFor = 5)}>Busy for 5 requests</button>
      </aside>
    </>
  )
}
