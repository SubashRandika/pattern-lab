import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import '@fontsource-variable/nunito/index.css'
import '@fontsource-variable/space-grotesk/index.css'
import '@fontsource-variable/jetbrains-mono/index.css'
import './globals.css'
import { AppShell } from '@/components/shell/app-shell'
import { themeScript } from '@/components/shell/theme-script'

export const metadata: Metadata = {
  title: { default: 'PatternLab', template: '%s | PatternLab' },
  description: 'See the Pattern. Master the Craft. Learn React patterns visually.',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body><AppShell>{children}</AppShell></body>
    </html>
  )
}
