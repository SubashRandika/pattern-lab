import Image from 'next/image'
import type { Photo } from './product'

export function Gallery({ photos }: { photos: Photo[] }) {
  return (
    <ul>
      {photos.map((photo) => (
        <li key={photo.src}>
          <Image src={photo.src} alt={photo.alt} width={400} height={400} sizes="(max-width: 640px) 50vw, 200px" preload />
        </li>
      ))}
    </ul>
  )
}
