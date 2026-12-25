import { memo, useCallback, type ComponentType } from 'react'
import { changeLeft, type Id } from './shop'

type Hire = { onHire: () => void }

export function withHire<P extends Id>(Inner: ComponentType<P & Hire>) {
  return function WithHire(props: P) {
    const { id } = props
    const onHire = useCallback(() => changeLeft(id, -1), [id])
    return <Inner {...props} onHire={onHire} />
  }
}

const BigPicture = memo(function BigPicture({ id, onHire }: Id & Hire) {
  return <button onClick={onHire}>Hire the {id}</button>
})

export const Picture = withHire<Id>(BigPicture)
