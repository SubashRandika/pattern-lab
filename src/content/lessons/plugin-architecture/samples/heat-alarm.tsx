import type { Places, Plugin } from './plugin'

function HeatAlarm({ readings, openRoof }: Places['alarm']) {
  if ((readings.air ?? 0) < 30) return null
  return <p>It is too hot. <button onClick={openRoof}>Let air in</button></p>
}

export const heat: Plugin = {
  id: 'hot.heat',
  name: 'Heat',
  parts: { alarm: HeatAlarm },
}
