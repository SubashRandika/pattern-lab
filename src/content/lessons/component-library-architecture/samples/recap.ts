// package.json: the app brings React, and may use two entries
export const packageJson = {
  name: '@corner/ui',
  type: 'module',
  exports: { '.': './dist/index.js', './region': './dist/region.js' },
  sideEffects: false,
  peerDependencies: { react: '^19.0.0' },
}
