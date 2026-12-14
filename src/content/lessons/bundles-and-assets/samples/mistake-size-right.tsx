import Image from 'next/image'

export function Banner({ src }: { src: string }) {
  return (
    <div style={{ position: 'relative', aspectRatio: '3 / 1' }}>
      <Image src={src} alt="This week: shoes for trail running" fill sizes="100vw" />
    </div>
  )
}
