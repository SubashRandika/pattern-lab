// ui/test-page.tsx
import { PriceTag } from './src/index.js'
import { RegionProvider } from './src/region.js'

export function TestPage() {
  return (
    <RegionProvider region="switzerland">
      <PriceTag amount={4.5} />
    </RegionProvider>
  )
}
