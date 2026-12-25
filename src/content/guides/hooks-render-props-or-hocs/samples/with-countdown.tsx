import type { ComponentType } from 'react'
import { useCountdown } from './use-countdown'

export function withCountdown<P>(
  Inner: ComponentType<P & { left: number }>, seconds: number,
) {
  return function WithCountdown(props: P) {
    return <Inner {...props} left={useCountdown(seconds)} />
  }
}

type Props = { onSing: () => void; left: number }

function Screen({ onSing, left }: Props) {
  return (
    <>
      <p>{left ? `Your song starts in ${left}` : 'Your turn!'}</p>
      <button disabled={left > 0} onClick={onSing}>Sing</button>
    </>
  )
}

export const SingerScreen =
  withCountdown<{ onSing: () => void }>(Screen, 20)
