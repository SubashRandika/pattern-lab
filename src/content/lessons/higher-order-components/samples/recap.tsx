import type { ComponentType } from 'react'
import { useStock } from './costume-card-hook'

type Id = { id: string }

/** Takes a component, and returns one that needs fewer props. */
export function withLeft<P extends Id>(
  Inner: ComponentType<P & { left: number }>,
) {
  return function WithLeft(props: P) {
    return <Inner {...props} left={useStock(props.id).left} />
  }
}

// Once, outside every component.
export const Badge = withLeft<Id>(({ left }) => <b>{left} left</b>)
