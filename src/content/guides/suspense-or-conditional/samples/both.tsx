import { AddToBasket } from './basket'
import { BookPage } from './with-suspense'

export function BookShop() {
  return (
    <main>
      <BookPage id="lighthouse-keeper" />
      <AddToBasket id="lighthouse-keeper" />
    </main>
  )
}
