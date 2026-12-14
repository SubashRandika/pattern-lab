import Image from 'next/image'

export function ProductPhoto() {
  return (
    <Image
      src="/photos/red-shoes.jpg" alt="Red running shoes, seen from the side"
      width={1200} height={800}
      sizes="(max-width: 640px) 100vw, 50vw"
      loading="eager" fetchPriority="high"
    />
  )
}
