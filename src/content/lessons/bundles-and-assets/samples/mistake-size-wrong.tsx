import Image from 'next/image'

export function Banner({ src }: { src: string }) {
  return <Image src={src} alt="This week: shoes for trail running" />
}
