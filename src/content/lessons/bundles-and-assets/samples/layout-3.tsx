import Script from 'next/script'
import type { ReactNode } from 'react'

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter&display=swap" />
      </head>
      <body style={{ fontFamily: 'Inter, sans-serif' }}>
        {children}
        <Script src="https://chat.example.com/widget.js" />
      </body>
    </html>
  )
}
