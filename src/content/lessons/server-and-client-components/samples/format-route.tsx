// Stands for a large library that turns text into elements.
export function formatRoute(text: string) {
  return text.split('\n').map((line) => (line.startsWith('! ') ? <strong key={line}>Take care: {line.slice(2)}</strong> : <p key={line}>{line}</p>))
}
