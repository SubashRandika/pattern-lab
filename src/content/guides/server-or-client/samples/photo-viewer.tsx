'use client'

import Image from 'next/image'
import { useState } from 'react'

type Photo = { src: string; alt: string }

export function PhotoViewer({ photos }: { photos: Photo[] }) {
  const [index, setIndex] = useState(0)
  const photo = photos[index]
  if (!photo) return null

  return (
    <section>
      <Image src={photo.src} alt={photo.alt} width={960} height={640} />
      <button onClick={() => setIndex((index + 1) % photos.length)}>Next photo</button>
    </section>
  )
}
