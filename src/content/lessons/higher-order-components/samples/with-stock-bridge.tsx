import type { ComponentType } from 'react'
import { useStock } from './costume-card-hook'
import type { Id } from './shop'

/** @deprecated Call `useStock` in new parts. 40 pages still use this. */
export function withStock<P extends Id>(
  Inner: ComponentType<P & { left: number }>,
) {
  return function WithStock(props: P) {
    return <Inner {...props} left={useStock(props.id).left} />
  }
}
