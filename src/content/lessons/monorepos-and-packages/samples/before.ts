// Four repositories. This is what each package.json says.
export const wine = {
  name: '@hillside/wine',
  version: '3.2.1', // the repaired price
}
export const shop = {
  name: 'shop',
  dependencies: { '@hillside/wine': '^3.2.0' }, // asks after an update
}
export const cellar = {
  name: 'cellar',
  dependencies: { '@hillside/wine': '^2.4.0' }, // never gets a version 3
}
export const tasting = {
  name: 'tasting',
  dependencies: { '@hillside/wine': '3.1.0' }, // gets this one, for ever
}
