import type { ReactNode } from 'react'

// Runs before anything is painted, and before React
const readTheme = `
  const theme = localStorage.getItem('theme')
  if (theme) document.documentElement.dataset.theme = theme
`

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme="day" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: readTheme }} />
        {children}
      </body>
    </html>
  )
}
