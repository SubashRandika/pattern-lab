// check/test-page.tsx, in an app that has installed the package
import { PriceTag } from '@corner/ui'
import { RegionProvider } from '@corner/ui/region'

export function TestPage() {
  return (
    <RegionProvider region="switzerland">
      <PriceTag amount={4.5} />
    </RegionProvider>
  )
}
