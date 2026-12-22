import { useState } from 'react'
import { AdoptionForm } from './adoption-form'
import { inbox, type Application } from './rescue'

export function AdoptionPage() {
  const [received, setReceived] = useState<Application | null>(null)
  return (
    <div>
      <AdoptionForm send={async (application) => {
        await inbox.send(application)
        setReceived(application)
      }} />
      {received && <pre aria-label="What the rescue received">{JSON.stringify(received, null, 2)}</pre>}
    </div>
  )
}
