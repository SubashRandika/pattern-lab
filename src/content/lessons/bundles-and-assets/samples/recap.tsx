import Image from 'next/image'
import Script from 'next/script'
import { AddToBasket } from './add-to-basket'

export default function ProductPage() {
  return (
    <main>
      <Image
        src="/photos/red-shoes.jpg" alt="Red running shoes, seen from the side"
        width={1200} height={800} sizes="(max-width: 640px) 100vw, 50vw"
        loading="eager" fetchPriority="high"
      />
      <h1>Red running shoes</h1>
      <AddToBasket />
      <Script src="https://chat.example.com/widget.js" strategy="lazyOnload" />
    </main>
  )
}
