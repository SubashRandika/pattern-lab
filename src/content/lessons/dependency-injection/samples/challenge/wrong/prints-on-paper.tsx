import { createContext, use, useEffect, useState } from 'react'
import type { ReactNode } from 'react'

export type Printer = {
  /** Tells how many labels are left, now and after each one.
      Returns a function that closes the connection. */
  connect: (onLeft: (labels: number) => void) => () => void
  print: (text: string) => void
}

const officePrinter: Printer = { connect: () => () => {}, print: (text) => console.log(`On paper: ${text}`) }

type Props = { printer: Printer; children: ReactNode }

type Value = { printer: Printer; left: number }
const PrinterContext = createContext<Value | null>(null)

export function PrinterProvider({ printer, children }: Props) {
  const [left, setLeft] = useState(0)
  useEffect(() => printer.connect(setLeft), [printer])

  return (
    <PrinterContext value={{ printer, left }}>{children}</PrinterContext>
  )
}

function usePrinter() {
  const value = use(PrinterContext)
  if (!value) throw new Error('This part needs a PrinterProvider')
  return value
}

export function LabelsLeft() {
  const { left } = usePrinter()
  return <p>{left} labels left</p>
}

export function PrintButton({ cheese }: { cheese: string }) {
  usePrinter()
  return (
    <button onClick={() => officePrinter.print(cheese)}>
      Print {cheese}
    </button>
  )
}
