// package.json of a library with a date field
export const packageJson = {
  name: '@corner/dates',
  type: 'module',
  exports: { '.': './dist/index.js' },
  dependencies: {
    react: '19.0.0',
    'date-names': '^3.1.0',
  },
}
