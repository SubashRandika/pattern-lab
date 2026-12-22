import { useState } from 'react'
import { AdoptionForm } from './adoption-form'

export function App() {
  const [received, setReceived] = useState('')
  return (
    <div>
      <AdoptionForm send={async (application) => {
        await new Promise((resolve) => setTimeout(resolve, 400))
        setReceived(JSON.stringify(application, null, 2))
      }} />
      {received && <pre aria-label="What the rescue received">{received}</pre>}
    </div>
  )
}
