import type { Printer } from './labels'

// Two small stand-ins. The office printer uses real paper.
function createPrinter(name: string, labels: number): Printer {
  const listeners = new Set<(labels: number) => void>()
  return {
    connect(onLeft) {
      console.log(`${name}: connected`)
      listeners.add(onLeft)
      onLeft(labels)
      return () => {
        console.log(`${name}: closed`)
        listeners.delete(onLeft)
      }
    },
    print(text) {
      labels--
      console.log(`${name}: ${text}`)
      listeners.forEach((onLeft) => onLeft(labels))
    },
  }
}

export const officePrinter = createPrinter('Office printer', 100)
export const practicePrinter = createPrinter('Practice printer', 5)
