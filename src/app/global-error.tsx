'use client'

/** Shown when the frame around every page fails. It has only its own styles, because the app's may not have loaded. */
export default function GlobalError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: '4rem 1.5rem', fontFamily: 'system-ui, sans-serif', lineHeight: 1.5, background: '#15181e', color: '#f3f5f8' }}>
        <title>PatternLab could not start</title>
        <main style={{ maxWidth: '36rem', margin: '0 auto' }}>
          <h1 style={{ fontSize: '1.75rem' }}>PatternLab could not start</h1>
          <p>Your saved progress is not affected. Try again, or reload the page.</p>
          <button type="button" onClick={retry} style={{ padding: '0.7rem 1.25rem', border: 0, borderRadius: 99, font: 'inherit', fontWeight: 700, background: '#f3f5f8', color: '#15181e', cursor: 'pointer' }}>Try again</button>
        </main>
      </body>
    </html>
  )
}
