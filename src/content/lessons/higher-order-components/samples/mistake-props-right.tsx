import type { ComponentProps, ComponentType } from 'react'

type ButtonProps = ComponentProps<'button'>

export function withClickLog(Inner: ComponentType<ButtonProps>) {
  return function WithClickLog({ onClick, ...rest }: ButtonProps) {
    return (
      <Inner {...rest}
        onClick={(event) => { console.log('click'); onClick?.(event) }} />
    )
  }
}

export const HireButton = withClickLog((props) => <button {...props} />)
