import type { ReactNode } from 'react'
import { useCountdown } from './use-countdown'

type Props = { seconds: number; children: (left: number) => ReactNode }

export function Countdown({ seconds, children }: Props) {
  return children(useCountdown(seconds))
}

export function SingerScreen({ onSing }: { onSing: () => void }) {
  return (
    <Countdown seconds={20}>
      {(left) => (
        <>
          <p>{left ? `Your song starts in ${left}` : 'Your turn!'}</p>
          <button disabled={left > 0} onClick={onSing}>Sing</button>
        </>
      )}
    </Countdown>
  )
}
