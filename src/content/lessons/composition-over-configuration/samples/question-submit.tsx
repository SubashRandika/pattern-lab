import type { ComponentProps } from 'react'

type ButtonProps = ComponentProps<'button'>

function Button(props: ButtonProps) {
  return <button {...props} className="button" />
}

function SubmitButton({ children }: ButtonProps) {
  return <Button type="submit">{children}</Button>
}

export function SaveBar({ saving }: { saving: boolean }) {
  return <SubmitButton disabled={saving}>Save</SubmitButton>
}
