import { lazy, Suspense, type ComponentProps } from 'react'

/** lazy wants a default export. For a module without one, such as many libraries, hand over the one you want. */
const PdfExport = lazy(() => import('./pdf-export').then((module) => ({ default: module.PdfExport })))

type Props = ComponentProps<typeof PdfExport>

export function ExportPanel(props: Props) {
  return (
    <Suspense fallback={<p role="status">Loading the exporter…</p>}>
      <PdfExport {...props} />
    </Suspense>
  )
}
