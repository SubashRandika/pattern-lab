// A real app keeps this in a .css file.
export const tokens = `
:root {
  color-scheme: light dark;
  --page: light-dark(#ffffff, #0b0d12);
  --text: light-dark(#15181e, #f2b8ae);
  --line: light-dark(#7f8897, #a85a50);
  --action: light-dark(#1f5fd6, #f2b8ae);
  --on-action: light-dark(#ffffff, #0b0d12);
}
[data-theme='light'] { color-scheme: light }
[data-theme='dark'] { color-scheme: dark }
body, [data-theme] { background: var(--page); color: var(--text) }
`
