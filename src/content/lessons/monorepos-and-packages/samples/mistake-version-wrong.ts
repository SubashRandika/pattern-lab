// packages/wine/package.json
export const wine = { name: '@hillside/wine', version: '2.0.0' }

// apps/shop/package.json
export const shop = {
  name: 'shop',
  dependencies: { '@hillside/wine': '^1.0.0' },
}
