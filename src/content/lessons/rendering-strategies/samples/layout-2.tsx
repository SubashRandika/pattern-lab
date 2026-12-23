import type { ReactNode } from 'react'
import { cookies } from 'next/headers'

// app/layout.tsx: around every page of the site
export default async function RootLayout({ children }: { children: ReactNode }) {
  const name = (await cookies()).get('name')?.value

  return (
    <html lang="en">
      <body>
        <header>{name ? `Welcome back, ${name}` : 'Welcome on board'}</header>
        {children}
      </body>
    </html>
  )
}
