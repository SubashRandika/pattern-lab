// packages/wine/package.json
export const winePackage = {
  name: '@hillside/wine',
  version: '1.0.0',
  private: true,
  type: 'module',
  exports: { '.': './src/index.ts' },
}
