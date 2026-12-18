/** From the design system. You use it as it is: it tells the page what was typed, and the page owns the value. */
export function SearchBox({ value, onValueChange }: { value: string; onValueChange: (value: string) => void }) {
  return <label>Search <input value={value} onChange={(e) => onValueChange(e.target.value)} /></label>
}
