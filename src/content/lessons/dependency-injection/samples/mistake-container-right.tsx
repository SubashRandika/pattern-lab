type Printer = { print: (text: string) => void }
type Props = { text: string; printer: Printer }

export function PrintButton({ text, printer }: Props) {
  return <button onClick={() => printer.print(text)}>Print</button>
}
