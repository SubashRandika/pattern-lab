import Image from 'next/image'

export function Gallery() {
  return (
    <ul>
      <li><Image src="/photos/red-shoes-top.jpg" alt="The shoes from above" width={400} height={400} /></li>
      <li><Image src="/photos/red-shoes-sole.jpg" alt="The sole, with its deep grooves" width={400} height={400} /></li>
      <li><Image src="/photos/divider.png" alt="" width={400} height={8} /></li>
    </ul>
  )
}
