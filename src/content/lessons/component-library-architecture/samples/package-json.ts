// ui/package.json
export const packageJson = {
  name: '@corner/ui',
  version: '2.0.0',
  type: 'module',
  files: ['dist'],
  exports: {
    '.': './dist/index.js',
    './region': './dist/region.js',
  },
  sideEffects: false,
  peerDependencies: { react: '^19.0.0' },
  devDependencies: { react: '^19.0.0', '@types/react': '^19.0.0' },
}
