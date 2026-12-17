import type { ComponentProps, ReactNode } from 'react'

// Move the behaviour of OldMenu into these four parts, and leave its looks and words behind.
export function Menu({ children }: { children: ReactNode }) {
  return <>{children}</>
}

export function MenuButton(props: ComponentProps<'button'>) {
  return <button type="button" {...props} />
}

export function MenuList(props: ComponentProps<'div'>) {
  return <div {...props} />
}

export function MenuItem(props: ComponentProps<'button'>) {
  return <button type="button" {...props} />
}
