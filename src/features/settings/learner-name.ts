import { createSetting } from '@/lib/local-setting'

export const maxNameLength = 40
export const learnerName = createSetting('pl-name', '', (v): v is string => typeof v === 'string' && v.length <= maxNameLength)
