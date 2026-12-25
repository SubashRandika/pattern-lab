// package.json, at the top
export const root = { private: true, workspaces: ['packages/*', 'apps/*'] }

// packages/wine/package.json
export const wine = {
  name: '@hillside/wine',
  version: '1.0.0',
  private: true,
  exports: { '.': './src/index.ts' },
}

// apps/shop/package.json: names everything that the shop imports
export const shop = {
  name: 'shop',
  dependencies: { '@hillside/wine': '*', 'tiny-dates': '^1.0.0' },
}

// apps/shop/src/cart.tsx
export const code = `import { priceOf } from '@hillside/wine'`
