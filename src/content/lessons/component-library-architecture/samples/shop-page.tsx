import { PriceTag } from '@corner/ui'
import { RegionProvider } from '@corner/ui/region'

export function ShopPage() {
  return (
    <RegionProvider region="switzerland">
      <h1>Cough syrup</h1>
      <PriceTag amount={4.5} />
    </RegionProvider>
  )
}
