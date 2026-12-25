// packages/wine/package.json
export const wine = {
  name: '@hillside/wine',
  version: '1.0.0', // nobody asks for it, so it can stay
  private: true,
}

// apps/shop/package.json
export const shop = {
  name: 'shop',
  dependencies: { '@hillside/wine': '*' },
}
