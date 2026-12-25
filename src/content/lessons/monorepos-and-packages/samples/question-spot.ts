// apps/tasting/package.json
export const tasting = {
  name: 'tasting',
  private: true,
  dependencies: {
    '@hillside/wine': '^1.4.0',
    'tiny-dates': '^1.0.0',
  },
}
// packages/wine/package.json
export const wine = {
  name: '@hillside/wine',
  version: '2.0.0',
  exports: { '.': './src/index.ts' },
}
