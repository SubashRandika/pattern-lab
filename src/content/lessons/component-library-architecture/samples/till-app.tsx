import { DoseCounter, PriceTag } from '@corner/ui'
import { RegionProvider } from '@corner/ui/region'

export function TillApp() {
  return (
    <RegionProvider region="switzerland">
      <PriceTag amount={4.5} />
      <DoseCounter />
    </RegionProvider>
  )
}
