import { affected } from './affected'

const packages = {
  wine: {},
  labels: { dependencies: { wine: '*' } },
  printer: {},
  shop: { dependencies: { wine: '*' } },
  cellar: { dependencies: { labels: '*', printer: '*' } },
}

export const answer = affected(packages, ['labels'])
