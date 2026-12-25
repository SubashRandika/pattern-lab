// package.json, at the top of the repository
export const root = {
  name: 'hillside',
  private: true,
  workspaces: ['packages/*', 'apps/*'],
  scripts: {
    check: 'tsc -b',
    test: 'npm test --workspaces --if-present',
  },
}
