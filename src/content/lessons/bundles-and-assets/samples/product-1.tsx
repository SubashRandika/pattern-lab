import { paragraphs } from './description'
import { product } from './product'

export default function ProductPage() {
  return (
    <main>
      <img src="/photos/red-shoes-4000.jpg" alt="Red running shoes, seen from the side" />
      <h1>{product.name}</h1>
      {paragraphs(product.description).map((text) => <p key={text}>{text}</p>)}
    </main>
  )
}
