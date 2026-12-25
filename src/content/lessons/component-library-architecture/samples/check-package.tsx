// check/check.tsx, in an app of its own that has installed the package
import { renderToString } from 'react-dom/server'
import { DoseCounter, PriceTag } from '@corner/ui'
import { RegionProvider } from '@corner/ui/region'

const html = renderToString(
  <RegionProvider region="switzerland">
    <PriceTag amount={4.5} />
    <DoseCounter />
  </RegionProvider>,
)
if (!html.includes('4.50 CHF')) throw new Error('PriceTag missed the region')
