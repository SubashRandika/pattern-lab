import type { ComponentProps } from 'react'
import { LoaderCircle } from 'lucide-react'

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger'
type Size = 'sm' | 'md' | 'icon'

const variants: Record<Variant, string> = {
  primary: 'meaningful bg-accent text-on-accent hover:bg-accent-hover',
  secondary: 'border-2 border-fg text-fg hover:bg-hover',
  ghost: 'text-fg-2 hover:bg-hover hover:text-fg aria-pressed:text-fg aria-pressed:bg-hover',
  danger: 'border-2 border-error text-error hover:bg-hover',
}
const sizes: Record<Size, string> = { sm: 'h-8 px-3 text-sm', md: 'h-11 px-5', icon: 'size-10' }

/** Class names for a button, so links can look like one without nesting elements. */
export function buttonClass(variant: Variant = 'secondary', size: Size = 'md') {
  return `inline-flex shrink-0 items-center justify-center gap-2 rounded-full font-bold transition-colors disabled:opacity-50 aria-disabled:cursor-default aria-disabled:opacity-50 ${variants[variant]} ${sizes[size]}`
}

type Props = ComponentProps<'button'> & { variant?: Variant; size?: Size; loading?: boolean }

export function Button({ variant, size, loading = false, className = '', children, disabled, type = 'button', ...rest }: Props) {
  return (
    <button type={type} disabled={disabled || loading} aria-busy={loading || undefined} className={`${buttonClass(variant, size)} ${className}`} {...rest}>
      {loading && <LoaderCircle aria-hidden className="size-4 animate-spin" />}
      {children}
    </button>
  )
}
