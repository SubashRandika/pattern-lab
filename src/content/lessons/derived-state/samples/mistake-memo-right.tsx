export function Price({ net, tax }: { net: number; tax: number }) {
  return <p>{net + tax} euros</p>
}
