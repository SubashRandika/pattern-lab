import { AddToBasket } from './add-to-basket'
import { paragraphs } from './description'
import { Gallery } from './gallery'
import { product } from './product'
import { ProductPhoto } from './product-photo'

export default function ProductPage() {
  return (
    <main>
      <ProductPhoto />
      <h1>{product.name}</h1>
      {paragraphs(product.description).map((text) => <p key={text}>{text}</p>)}
      <AddToBasket />
      <Gallery photos={product.gallery} />
    </main>
  )
}
