import { createBus } from './create-bus'

export const tooFast = createBus<number>()

type Props = { speed: number }

export function Speedometer({ speed }: Props) {
  if (speed > 100) tooFast.tell(speed)

  return <p>{speed} km/h</p>
}
