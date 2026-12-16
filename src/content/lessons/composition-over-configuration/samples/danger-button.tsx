import type { ComponentProps } from 'react'

type ButtonProps = ComponentProps<'button'> & { tone?: 'normal' | 'danger' }

export function Button({ tone = 'normal', type = 'button', ...rest }: ButtonProps) {
  return <button type={type} className={`button button-${tone}`} {...rest} />
}

/** A Button with one choice made. Everything else still works. */
export function DangerButton(props: Omit<ButtonProps, 'tone'>) {
  return <Button {...props} tone="danger" />
}

export function App() {
  return (
    <>
      <Button onClick={() => console.log('Saved')}>Save</Button>
      <DangerButton disabled title="You are not the owner">Delete project</DangerButton>
    </>
  )
}
