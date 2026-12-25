// ui/package.json: two entries, and nothing past them
export const packageJson = {
  name: '@corner/ui',
  version: '2.0.0',
  type: 'module',
  exports: {
    '.': './dist/index.js',
    './region': './dist/region.js',
  },
  peerDependencies: { react: '^19.0.0' },
}
