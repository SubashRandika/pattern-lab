import type { ViewTransitionClassPerType } from 'react'

export type Direction = 'next' | 'previous'

// A class for each type of change. 'none': this part has no animation of its own.
export const enterFrom: ViewTransitionClassPerType = { next: 'from-right', previous: 'from-left', default: 'none' }
export const exitTo: ViewTransitionClassPerType = { next: 'to-left', previous: 'to-right', default: 'none' }

export const css = `
::view-transition-new(.from-right) { animation: 300ms ease-out both slide-from-right; }
::view-transition-new(.from-left) { animation: 300ms ease-out both slide-from-left; }
::view-transition-old(.to-left) { animation: 300ms ease-in both slide-to-left; }
::view-transition-old(.to-right) { animation: 300ms ease-in both slide-to-right; }
@keyframes slide-from-right { from { transform: translateX(100%); } }
@keyframes slide-from-left { from { transform: translateX(-100%); } }
@keyframes slide-to-left { to { transform: translateX(-100%); } }
@keyframes slide-to-right { to { transform: translateX(100%); } }

@media (prefers-reduced-motion: reduce) {
  ::view-transition-group(*), ::view-transition-old(*), ::view-transition-new(*) { animation: none !important; }
}
`
