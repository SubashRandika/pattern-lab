import type { NextConfig } from 'next'

const config: NextConfig = {
  reactStrictMode: true,
  turbopack: { root: __dirname },
  // The playground's sandbox may never be navigated to another site.
  headers: async () => [{ source: '/:path*', headers: [{ key: 'Content-Security-Policy', value: "frame-src 'self'" }] }],
}
export default config
