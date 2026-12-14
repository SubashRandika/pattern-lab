/** Stands for a large library that formats product descriptions. */
export function paragraphs(text: string): string[] {
  return text.split('\n\n').map((part) => part.trim()).filter(Boolean)
}
