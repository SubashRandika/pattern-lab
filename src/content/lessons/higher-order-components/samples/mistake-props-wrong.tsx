import type { ComponentProps, ComponentType } from 'react'

type ButtonProps = ComponentProps<'button'>

export function withClickLog(Inner: ComponentType<ButtonProps>) {
  return function WithClickLog({ children, onClick }: ButtonProps) {
    return (
      <Inner onClick={(event) => { console.log('click'); onClick?.(event) }}>
        {children}
      </Inner>
    )
  }
}

export const HireButton = withClickLog((props) => <button {...props} />)
