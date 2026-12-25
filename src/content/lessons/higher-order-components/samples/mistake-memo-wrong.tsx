import { memo, type ComponentType } from 'react'
import { changeLeft, type Id } from './shop'

type Hire = { onHire: () => void }

export function withHire<P extends Id>(Inner: ComponentType<P & Hire>) {
  return function WithHire(props: P) {
    return <Inner {...props} onHire={() => changeLeft(props.id, -1)} />
  }
}

const BigPicture = memo(function BigPicture({ id, onHire }: Id & Hire) {
  return <button onClick={onHire}>Hire the {id}</button>
})

export const Picture = withHire<Id>(BigPicture)
