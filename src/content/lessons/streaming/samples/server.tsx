import { renderToReadableStream } from 'react-dom/server'
import ResortPage from './resort-page'

const type = { 'Content-Type': 'text/html; charset=utf-8' }

export async function answer(request: Request): Promise<Response> {
  try {
    const page = await renderToReadableStream(
      <html lang="en"><body><ResortPage /></body></html>,
      {
        bootstrapModules: ['/app.js'],
        signal: request.signal,
        onError: (error) => console.error(error),
      },
    )
    return new Response(page, { status: 200, headers: type })
  } catch {
    const sorry = '<h1>Try again later</h1>'
    return new Response(sorry, { status: 500, headers: type })
  }
}
