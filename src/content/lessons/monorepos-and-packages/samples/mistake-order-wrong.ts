// package.json, at the top
export const root = {
  name: 'hillside',
  private: true,
  workspaces: ['apps/*', 'packages/*'],
  scripts: { build: 'npm run build --workspaces' },
}
