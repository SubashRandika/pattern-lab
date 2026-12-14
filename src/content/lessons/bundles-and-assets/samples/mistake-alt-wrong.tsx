import Image from 'next/image'

export function Gallery() {
  return (
    <ul>
      <li><Image src="/photos/red-shoes-top.jpg" alt="red-shoes-top.jpg" width={400} height={400} /></li>
      <li><Image src="/photos/red-shoes-sole.jpg" alt="image" width={400} height={400} /></li>
      <li><Image src="/photos/divider.png" alt="divider" width={400} height={8} /></li>
    </ul>
  )
}
