import { isChild, type Visitor } from '../shared/visitor'

export function TablePlan({ visitor }: { visitor: Visitor }) {
  const menu = isChild(visitor) ? 'children’s menu' : 'full menu'
  return <p>{visitor.name}: {menu}</p>
}
