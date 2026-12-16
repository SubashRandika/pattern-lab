import type { ComponentProps } from 'react'

type ButtonProps = ComponentProps<'button'> & { tone?: 'normal' | 'danger' }

function Button({ tone = 'normal', ...rest }: ButtonProps) {
  return <button className={tone} {...rest} />
}

function DangerButton(props: ButtonProps) {
  return <Button tone="danger" {...props} />
}

export function App() {
  return <DangerButton tone="normal">Delete</DangerButton>
}
