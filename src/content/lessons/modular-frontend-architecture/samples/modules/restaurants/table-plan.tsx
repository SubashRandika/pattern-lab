import { diners, getsChildrensMenu } from './diner'

export function TablePlan() {
  return diners.map((diner) => {
    const menu = getsChildrensMenu(diner) ? 'children’s menu' : 'full menu'
    const without = diner.allergies.join(', ')
    return <p key={diner.id}>{diner.id}: {menu}, no {without}</p>
  })
}
