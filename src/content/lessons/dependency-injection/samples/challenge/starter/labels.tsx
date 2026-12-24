import { useEffect, useState, type ReactNode } from 'react'
import { officePrinter } from './printers'

export type Printer = {
  /** Tells how many labels are left, now and after each one.
      Returns a function that closes the connection. */
  connect: (onLeft: (labels: number) => void) => () => void
  print: (text: string) => void
}

type Props = { printer: Printer; children: ReactNode }

export function PrinterProvider({ children }: Props) {
  return <>{children}</>
}

export function LabelsLeft() {
  const [left, setLeft] = useState(0)
  useEffect(() => {
    officePrinter.connect(setLeft)
  })
  return <p>{left} labels left</p>
}

export function PrintButton({ cheese }: { cheese: string }) {
  return (
    <button onClick={() => officePrinter.print(cheese)}>
      Print {cheese}
    </button>
  )
}
