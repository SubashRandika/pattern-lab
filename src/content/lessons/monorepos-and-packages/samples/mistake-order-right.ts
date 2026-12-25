// package.json, at the top. labels needs wine, and the apps need both.
export const root = {
  name: 'hillside',
  private: true,
  workspaces: ['packages/wine', 'packages/labels', 'apps/*'],
  scripts: { build: 'npm run build --workspaces' },
}
