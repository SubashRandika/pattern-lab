import type { AppModule } from '../../shared/app-module'
import { TablePlan } from './table-plan'

export const restaurants: AppModule = {
  path: '/tables',
  label: 'Tables',
  Page: TablePlan,
}
