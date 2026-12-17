import { useState } from 'react'
import { Slider } from 'radix-ui'

export function PriceRange({ max, onChoose }: { max: number; onChoose: (from: number, to: number) => void }) {
  const [[from, to], setRange] = useState([50, 200] as [number, number])
  return (
    <div className="price">
      <p>€{from} to €{to} a night</p>
      <Slider.Root value={[from, to]} max={max} step={10} onValueChange={([a, b]) => setRange([a!, b!])} onValueCommit={([a, b]) => onChoose(a!, b!)}>
        <Slider.Track className="track"><Slider.Range className="chosen" /></Slider.Track>
        <Slider.Thumb className="thumb" aria-label="Lowest price" />
        <Slider.Thumb className="thumb" aria-label="Highest price" />
      </Slider.Root>
    </div>
  )
}
