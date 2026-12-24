import { useEffect, useEffectEvent } from 'react'
import type { Bus } from './create-bus'

export function useListen<T>(bus: Bus<T>, react: (event: T) => void) {
  const onEvent = useEffectEvent(react)

  useEffect(() => bus.listen((event) => onEvent(event)), [bus])
}
