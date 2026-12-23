/** Reads an answer as a browser gets it, piece by piece. */
export async function pieces(stream: ReadableStream<Uint8Array>) {
  const got: { html: string }[] = []
  const reader = stream.getReader()
  const text = new TextDecoder()
  for (;;) {
    const { done, value } = await reader.read()
    if (done) return got
    got.push({ html: text.decode(value, { stream: true }).replaceAll('<!-- -->', '') })
  }
}

/** The number of the first piece that holds `text`, or -1. */
export const pieceOf = (got: { html: string }[], text: string) => got.findIndex(({ html }) => html.includes(text))
