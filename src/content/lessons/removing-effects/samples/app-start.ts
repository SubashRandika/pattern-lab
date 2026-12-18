import { startReports } from './reports'

if (typeof window !== 'undefined') {
  startReports(window.location.pathname)
}
