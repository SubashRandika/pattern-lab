import { useEffect, useState } from 'react'
import { loadUploads, type Upload } from './api'

export function Uploads() {
  const [uploads, setUploads] = useState<Upload[] | null>(null)

  useEffect(() => {
    loadUploads().then(setUploads, () => {})
  }, [])

  if (!uploads) return <p>Loading…</p>
  return <p>{uploads.map((upload) => upload.file).join(', ')}</p>
}
