import type { NextConfig } from 'next'

// next.config.ts of the main app: one address for the visitor
export const ship: NextConfig = {
  rewrites: async () => [
    {
      source: '/restaurant/:path*',
      destination: 'https://restaurant.example/restaurant/:path*',
    },
  ],
}

// next.config.ts of the restaurant: an app of its own, in this folder
export const restaurant: NextConfig = { basePath: '/restaurant' }
