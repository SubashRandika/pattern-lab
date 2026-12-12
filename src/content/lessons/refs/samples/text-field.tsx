import { useRef, type ComponentProps } from 'react'

type TextFieldProps = ComponentProps<'input'> & { label: string }

function TextField({ label, ref, ...rest }: TextFieldProps) {
  return <label>{label} <input ref={ref} {...rest} /></label>
}

export function Login() {
  const password = useRef<HTMLInputElement>(null)

  return (
    <>
      <TextField label="Name" onKeyDown={(event) => { if (event.key === 'Enter') password.current?.focus() }} />
      <TextField label="Password" type="password" ref={password} />
    </>
  )
}
