// apps/shop/package.json, while src/opening.tsx imports 'tiny-dates'
export const shopPackage = {
  name: 'shop',
  dependencies: {
    '@hillside/wine': '*',
    'tiny-dates': '^1.0.0',
  },
}
