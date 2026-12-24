import { createContext, use } from 'react'
import type { Scale } from './scale'

type Services = {
  scale: Scale
  printer: { print: (text: string) => void }
  bank: { pay: (cents: number) => Promise<void> }
}
export const ServicesContext = createContext<Services | null>(null)

export function PrintButton({ text }: { text: string }) {
  const services = use(ServicesContext)
  return <button onClick={() => services?.printer.print(text)}>Print</button>
}
