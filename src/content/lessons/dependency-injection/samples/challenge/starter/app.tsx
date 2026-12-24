import { useState } from 'react'
import { LabelsLeft, PrintButton, PrinterProvider } from './labels'
import { officePrinter, practicePrinter } from './printers'

export function App() {
  const [practice, setPractice] = useState(true)

  return (
    <PrinterProvider printer={practice ? practicePrinter : officePrinter}>
      <h1>{practice ? 'Practice: no paper' : 'Labels'}</h1>
      <button onClick={() => setPractice(!practice)}>
        {practice ? 'Work' : 'Practise'}
      </button>
      <LabelsLeft />
      <PrintButton cheese="Brie" />
      <PrintButton cheese="Gouda" />
    </PrinterProvider>
  )
}
