// Comes after the tokens, so that it wins against data-theme.
export const print = `
@media print {
  :root, [data-theme] { color-scheme: light }
}
`
