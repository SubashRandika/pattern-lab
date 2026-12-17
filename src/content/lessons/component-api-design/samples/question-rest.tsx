import type { ComponentProps } from 'react'

type SwitchProps = Omit<ComponentProps<'label'>, 'onChange'> & { on: boolean; onOnChange: (on: boolean) => void; disabled?: boolean }

export function Switch({ on, onOnChange, children, ...rest }: SwitchProps) {
  return (
    <label {...rest}>
      <input type="checkbox" role="switch" checked={on} onChange={(event) => onOnChange(event.target.checked)} />
      {children}
    </label>
  )
}

export const Receipts = () => <Switch on onOnChange={console.log} disabled>Keep receipts</Switch>
