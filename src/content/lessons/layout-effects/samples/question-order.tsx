import { useEffect, useLayoutEffect } from 'react'

function Label() {
  useEffect(() => console.log('Label: effect'))
  useLayoutEffect(() => console.log('Label: layout'))
  return <p>Rays</p>
}

export function AquariumMap() {
  useEffect(() => console.log('AquariumMap: effect'))
  useLayoutEffect(() => console.log('AquariumMap: layout'))
  return <Label />
}
