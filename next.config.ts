import type { NextConfig } from 'next'

// React's development build needs eval. The finished app does not.
const scripts = process.env.NODE_ENV === 'development' ? "'self' 'unsafe-inline' 'unsafe-eval'" : "'self' 'unsafe-inline'"

/** The app loads nothing from other sites, sends nothing to them, and cannot be shown inside them. */
const app = [
  "default-src 'self'",
  // Next.js puts small scripts in its static pages, so inline scripts must be allowed.
  `script-src ${scripts}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  // The playground's sandbox may never be navigated to another site.
  "frame-src 'self'",
  "frame-ancestors 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join('; ')

/** Pages that run learner code are isolated however they are opened. Their own rules are inside them; see scripts/build-sandbox.mjs. */
const sandbox = "sandbox allow-scripts allow-forms; frame-ancestors 'self'"

const policy = (source: string, value: string) => ({ source, headers: [{ key: 'Content-Security-Policy', value }, { key: 'X-Content-Type-Options', value: 'nosniff' }] })

const config: NextConfig = {
  reactStrictMode: true,
  turbopack: { root: __dirname },
  // When several match, the last one wins.
  headers: async () => [policy('/:path*', app), policy('/sandbox.html', sandbox), policy('/challenge.html', sandbox)],
}
export default config
