export const css = `
::view-transition-new(.from-right) { animation: 300ms ease-out both slide-from-right; }
::view-transition-old(.to-left) { animation: 300ms ease-in both slide-to-left; }
@keyframes slide-from-right { from { transform: translateX(100%); } }
@keyframes slide-to-left { to { transform: translateX(-100%); } }
`
